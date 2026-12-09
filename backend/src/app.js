import express from 'express';
import { configureAuth } from './auth.js';
export async function createApp({db,username,password,frontendOrigins='http://localhost:5173,http://127.0.0.1:5173',trustProxy=false}) {
const store=db.collection('cm_v252_vanilla_snapshots');
const id='main';
const app=express();app.disable('x-powered-by');
if(trustProxy) app.set('trust proxy',1);
const origins=new Set(frontendOrigins.split(',').map(x=>x.trim()).filter(Boolean));
app.use((req,res,next)=>{
  res.set('Cache-Control','no-store');res.set('X-Content-Type-Options','nosniff');res.set('X-Frame-Options','DENY');
  const origin=req.get('Origin');
  if(origin){
    if(!origins.has(origin))return res.status(403).json({error:'Frontend origin not allowed'});
    res.set('Access-Control-Allow-Origin',origin);res.vary('Origin');
    res.set('Access-Control-Allow-Methods','GET,POST,PUT,OPTIONS');
    res.set('Access-Control-Allow-Headers','Authorization,Content-Type,X-CM-Client');
  }
  if(req.method==='OPTIONS')return res.sendStatus(204);
  next();
});
app.get('/health',(_req,res)=>res.json({status:'ok'}));
app.use('/api',(req,res,next)=>{if(req.get('X-CM-Client')!=='v252')return res.sendStatus(403);next();});
app.use(express.json({limit:'12mb'}));
const wrap=fn=>(req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next);
await configureAuth(app,db,username,password,wrap);
app.get('/api/state',wrap(async(req,res)=>{
  const doc=await store.findOne({_id:id});res.json({version:doc?.version??0,values:doc?.values??{}});
}));
const keys=new Set(['CM_MEMORIAL_CENTRE_MADAVOOR_V165_PROFILE_PEOPLE_ONLY','CM_MEMORIAL_CENTRE_MADAVOOR_V165_PROFILE_PEOPLE_ONLY_BEFORE_V193_RESET']);
app.put('/api/state',wrap(async(req,res)=>{
  const {version,key,value}=req.body??{};
  if(!Number.isSafeInteger(version)||version<0||!keys.has(key)||typeof value!=='string')return res.sendStatus(400);
  try{const parsed=JSON.parse(value);if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))return res.sendStatus(400);}catch{return res.sendStatus(400);}
  const current=await store.findOne({_id:id});if((current?.version??0)!==version)return res.sendStatus(409);
  const values={...current?.values,[key]:value};if(Buffer.byteLength(JSON.stringify(values))>12*1024*1024)return res.sendStatus(413);
  try{
    if(!current)await store.insertOne({_id:id,version:1,values,updatedAt:new Date()});
    else {const result=await store.updateOne({_id:id,version},{$set:{values,updatedAt:new Date()},$inc:{version:1}});if(!result.modifiedCount)return res.sendStatus(409);}
  }catch(e){if(e.code===11000)return res.sendStatus(409);throw e;}
  res.json({version:version+1});
}));
app.use((_req,res)=>res.status(404).json({error:'Not found'}));
app.use((err,req,res,next)=>{console.error('Request failed:',err.name);res.status(err.status||500).json({error:'Request failed'});});
return app;
}
