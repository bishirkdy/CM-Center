import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
const digest = value => createHash('sha256').update(value).digest('hex');
const equal = (a,b) => timingSafeEqual(Buffer.from(digest(a)),Buffer.from(digest(b)));
export async function configureAuth(app, db, username, password, wrap) {
  const sessions = db.collection('cm_v252_vanilla_sessions');
  await sessions.createIndex({expiresAt:1},{expireAfterSeconds:0});
  const attempts = new Map();
  const windowMs = 15*60*1000;
  app.post('/api/auth/login',wrap(async (req,res)=>{
    const now=Date.now();
    for(const [key,attempt] of attempts) if(attempt.until<=now) attempts.delete(key);
    const key=req.ip;
    const attempt=attempts.get(key)||{count:0,until:now+windowMs};
    if(attempt.count>=10 || (!attempts.has(key)&&attempts.size>=10000)) return res.status(429).json({error:'Too many attempts. Try again later.'});
    const {username:user,password:pass}=req.body??{};
    if(typeof user!=='string'||typeof pass!=='string'||user.length>256||pass.length>1024||!equal(user,username)||!equal(pass,password)){
      attempt.count++;attempts.set(key,attempt);return res.status(401).json({error:'Invalid username or password.'});
    }
    attempts.delete(key);
    const token=randomBytes(32).toString('base64url');
    const expiresAt=new Date(now+8*60*60*1000);
    await sessions.insertOne({_id:digest(token),username,expiresAt});
    res.json({token,expiresAt});
  }));
  app.use('/api',wrap(async(req,res,next)=>{
    const token=/^Bearer ([A-Za-z0-9_-]{43})$/.exec(req.get('Authorization')||'')?.[1];
    if(!token)return res.status(401).json({error:'Sign in required.'});
    const id=digest(token);
    const session=await sessions.findOne({_id:id,username,expiresAt:{$gt:new Date()}});
    if(!session)return res.status(401).json({error:'Session expired.'});
    req.sessionId=id;next();
  }));
  app.get('/api/auth/session',(req,res)=>res.json({username}));
  app.post('/api/auth/logout',wrap(async(req,res)=>{await sessions.deleteOne({_id:req.sessionId});res.json({ok:true});}));
}
