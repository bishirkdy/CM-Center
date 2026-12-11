import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
const scrypt = promisify(scryptCallback);
const digest = value => createHash('sha256').update(value).digest('hex');
const equal = (a,b) => timingSafeEqual(Buffer.from(digest(a)),Buffer.from(digest(b)));
export const ROLES = Object.freeze(['admin','office','management','field_executive','cashier']);
const USERNAME = /^[a-z0-9][a-z0-9._-]{2,63}$/;
const hashPassword = async password => {
  const salt = randomBytes(16);
  const key = await scrypt(password, salt, 64);
  return `scrypt$${salt.toString('base64url')}$${key.toString('base64url')}`;
};
const verifyPassword = async (password, stored) => {
  const [algorithm, saltText, keyText] = String(stored || '').split('$');
  if (algorithm !== 'scrypt' || !saltText || !keyText) return false;
  const salt = Buffer.from(saltText, 'base64url');
  const expected = Buffer.from(keyText, 'base64url');
  const actual = await scrypt(password, salt, expected.length);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
};
const publicUser = user => ({ username:user.username, role:user.role, profileId:user.profileId ?? null, active:user.active !== false });
export async function configureAuth(app, db, adminUsername, adminPassword, wrap) {
  const sessions = db.collection('cm_v252_vanilla_sessions');
  const users = db.collection('cm_v252_users');
  await sessions.createIndex({expiresAt:1},{expireAfterSeconds:0});
  await users.createIndex({role:1});
  // The environment administrator is a one-time seed and recovery account. An
  // existing account with the same username is never overwritten.
  if (!(await users.findOne({_id:adminUsername}))) {
    await users.insertOne({
      _id:adminUsername, username:adminUsername, passwordHash:await hashPassword(adminPassword),
      role:'admin', profileId:null, active:true, createdAt:new Date()
    });
  }
  const dummyHash = await hashPassword('not-a-real-password');
  const attempts = new Map();
  const windowMs = 15*60*1000;
  const requireRole = (...roles) => (req,res,next) =>
    req.user && roles.includes(req.user.role) ? next() : res.status(403).json({error:'Forbidden'});
  const endSessions = username => sessions.deleteMany({username});
  app.post('/api/auth/login',wrap(async (req,res)=>{
    const now=Date.now();
    for(const [key,attempt] of attempts) if(attempt.until<=now) attempts.delete(key);
    const key=req.ip;
    const attempt=attempts.get(key)||{count:0,until:now+windowMs};
    if(attempt.count>=10 || (!attempts.has(key)&&attempts.size>=10000)) return res.status(429).json({error:'Too many attempts. Try again later.'});
    const {username:user,password:pass}=req.body??{};
    if(typeof user!=='string'||typeof pass!=='string'||user.length>256||pass.length>1024){
      attempt.count++;attempts.set(key,attempt);return res.status(401).json({error:'Invalid username or password.'});
    }
    const account = await users.findOne({_id:user});
    const valid = account
      ? await verifyPassword(pass, account.passwordHash)
      : (await verifyPassword(pass, dummyHash), false);
    if(!account || account.active===false || !valid){
      attempt.count++;attempts.set(key,attempt);return res.status(401).json({error:'Invalid username or password.'});
    }
    attempts.delete(key);
    const token=randomBytes(32).toString('base64url');
    const expiresAt=new Date(now+8*60*60*1000);
    await sessions.insertOne({
      _id:digest(token), username:account.username, role:account.role,
      profileId:account.profileId ?? null, expiresAt
    });
    res.json({token,expiresAt,role:account.role,profileId:account.profileId ?? null});
  }));
  app.use('/api',wrap(async(req,res,next)=>{
    const token=/^Bearer ([A-Za-z0-9_-]{43})$/.exec(req.get('Authorization')||'')?.[1];
    if(!token)return res.status(401).json({error:'Sign in required.'});
    const id=digest(token);
    const session=await sessions.findOne({_id:id,expiresAt:{$gt:new Date()}});
    if(!session)return res.status(401).json({error:'Session expired.'});
    req.user={username:session.username,role:session.role,profileId:session.profileId ?? null};
    req.sessionId=id;next();
  }));
  app.get('/api/auth/session',(req,res)=>res.json(req.user));
  app.post('/api/auth/logout',wrap(async(req,res)=>{await sessions.deleteOne({_id:req.sessionId});res.json({ok:true});}));
  app.get('/api/users',requireRole('admin'),wrap(async(req,res)=>{
    const list=await (await users.find({})).toArray();
    res.json({users:list.map(publicUser).sort((a,b)=>a.username.localeCompare(b.username))});
  }));
  app.post('/api/users',requireRole('admin'),wrap(async(req,res)=>{
    const {username,password,role,profileId}=req.body??{};
    if(typeof username!=='string'||!USERNAME.test(username))return res.status(400).json({error:'Username must be 3-64 lowercase letters, numbers, dot, dash or underscore.'});
    if(typeof password!=='string'||password.length<12||password.length>1024)return res.status(400).json({error:'Password must be at least 12 characters.'});
    if(!ROLES.includes(role))return res.status(400).json({error:'Invalid role.'});
    if(profileId!=null&&(typeof profileId!=='string'||profileId.length>128))return res.status(400).json({error:'Invalid profile link.'});
    if(await users.findOne({_id:username}))return res.status(409).json({error:'Username already exists.'});
    const account={_id:username,username,passwordHash:await hashPassword(password),role,profileId:profileId??null,active:true,createdAt:new Date()};
    await users.insertOne(account);
    res.status(201).json({user:publicUser(account)});
  }));
  app.patch('/api/users/:username',requireRole('admin'),wrap(async(req,res)=>{
    const account=await users.findOne({_id:req.params.username});
    if(!account)return res.status(404).json({error:'User not found.'});
    const {password,role,profileId,active}=req.body??{};
    const update={updatedAt:new Date()};
    if(password!==undefined){
      if(typeof password!=='string'||password.length<12||password.length>1024)return res.status(400).json({error:'Password must be at least 12 characters.'});
      update.passwordHash=await hashPassword(password);
    }
    if(role!==undefined){
      if(!ROLES.includes(role))return res.status(400).json({error:'Invalid role.'});
      update.role=role;
    }
    if(profileId!==undefined){
      if(profileId!=null&&(typeof profileId!=='string'||profileId.length>128))return res.status(400).json({error:'Invalid profile link.'});
      update.profileId=profileId??null;
    }
    if(active!==undefined){
      if(typeof active!=='boolean')return res.status(400).json({error:'Invalid active flag.'});
      update.active=active;
    }
    const removesAdmin = account.role==='admin' && account.active!==false && ((update.role!==undefined&&update.role!=='admin')||update.active===false);
    if(removesAdmin){
      const admins=await (await users.find({role:'admin'})).toArray();
      if(admins.filter(user=>user.active!==false).length<=1)return res.status(409).json({error:'At least one active administrator is required.'});
    }
    await users.updateOne({_id:account._id},{$set:update});
    if(update.role!==undefined||update.active!==undefined||update.passwordHash)await endSessions(account.username);
    res.json({user:publicUser({...account,...update})});
  }));
  return { requireRole };
}
