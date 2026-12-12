import express from 'express';
import { isDeepStrictEqual } from 'node:util';
import { configureAuth } from './auth.js';
import { registerDigitalReceiptRoutes } from './digital-receipts.js';
import { registerLostDocumentRoutes } from './lost-documents.js';
const mainKey='CM_MEMORIAL_CENTRE_MADAVOOR_V165_PROFILE_PEOPLE_ONLY';
const uiKeys=new Set(['activeTab','overviewRibbonOpen','issueBookOwner','issueBoxOwner','issueDraftBooks','issueDraftBoxes']);
const businessState=value=>Object.fromEntries(Object.entries(value).filter(([key])=>!key.endsWith('Ui')&&!uiKeys.has(key)));
function sameBusiness(previous,parsed){
  try{return isDeepStrictEqual(businessState(JSON.parse(previous)),businessState(parsed));}
  catch{return false;}
}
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
    res.set('Access-Control-Allow-Methods','GET,POST,PUT,PATCH,OPTIONS');
    res.set('Access-Control-Allow-Headers','Authorization,Content-Type,X-CM-Client,X-CM-Filename,X-CM-Mime');
  }
  if(req.method==='OPTIONS')return res.sendStatus(204);
  next();
});
app.get('/health',(_req,res)=>res.json({status:'ok'}));
app.use('/api',(req,res,next)=>{if(req.get('X-CM-Client')!=='v252')return res.sendStatus(403);next();});
app.use(express.json({limit:'12mb'}));
const wrap=fn=>(req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next);
const {requireRole}=await configureAuth(app,db,username,password,wrap);
registerDigitalReceiptRoutes(app,store,requireRole,wrap);
registerLostDocumentRoutes(app,db,requireRole,wrap);
app.get('/api/state',wrap(async(req,res)=>{
  const doc=await store.findOne({_id:id});
  if(req.user.role==='admin')return res.json({version:doc?.version??0,values:doc?.values??{}});
  if(!doc?.values?.[mainKey])return res.json({version:doc?.version??0,values:{}});
  const saved=JSON.parse(doc.values[mainKey]),role=req.user.role,pid=String(req.user.profileId||'');
  const scoped=(list)=>Array.isArray(list)?list.filter(x=>String(x.pid||x.profileId)===pid):[];
  const profiles=role==='cashier'
    ?(saved.profiles||[]).filter(p=>['office','management'].includes(String(p.subData?.work?.department||'').trim().toLowerCase())).map(p=>({id:p.id,name:p.name,subData:{work:{department:p.subData.work.department}}}))
    :(saved.profiles||[]).filter(p=>String(p.id)===pid&&(!['office','management'].includes(role)||role===String(p.subData?.work?.department||'').trim().toLowerCase()));
  const digital=saved.digitalReceipts||{};
  const receipts=role==='cashier'?digital.receipts||[]:scoped(digital.receipts);
  const handover=role==='cashier'?digital.handover||[]:scoped(digital.handover);
  const books=role==='cashier'?[]:scoped(digital.books);
  const moves=role==='cashier'?[]:scoped(digital.moves);
  const purposes=role==='cashier'?[]:(digital.purposes||[]).filter(x=>!x.ownerId||String(x.ownerId)===pid);
  const projected={profiles,digitalReceipts:{books,receipts,handover,moves,purposes,models:digital.models||[],message:digital.message||''}};
  res.json({version:doc.version,values:{[mainKey]:JSON.stringify(projected)}});
}));
const keys=new Set([mainKey,mainKey+'_BEFORE_V193_RESET']);
app.put('/api/state',requireRole('admin'),wrap(async(req,res)=>{
  const {version,key,value}=req.body??{};
  if(!Number.isSafeInteger(version)||version<0||!keys.has(key)||typeof value!=='string')return res.sendStatus(400);
  let parsed;
  try{parsed=JSON.parse(value);if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))return res.sendStatus(400);}catch{return res.sendStatus(400);}
  const operation=/^[a-z0-9-]{1,40}$/.test(req.body?.operation||'')?req.body.operation:'unknown';
  const log=(outcome,currentVersion)=>console.info('State write',JSON.stringify({session:req.sessionId.slice(0,12),operation,key:key===mainKey?'main':'backup',expectedVersion:version,currentVersion,outcome}));
  const unchanged=doc=>doc?.values?.[key]!==undefined&&(doc.values[key]===value||(key===mainKey&&sameBusiness(doc.values[key],parsed)));
  const conflict=async()=>{
    const latest=await store.findOne({_id:id});
    if(unchanged(latest)){log('unchanged',latest.version);return res.json({version:latest.version});}
    log('conflict',latest?.version??0);return res.sendStatus(409);
  };
  const current=await store.findOne({_id:id});const currentVersion=current?.version??0;
  // A UI-only or identical write must not advance the shared business version,
  // even if another session has already saved a newer UI-only snapshot.
  if(unchanged(current)){log('unchanged',currentVersion);return res.json({version:currentVersion});}
  if(currentVersion!==version)return conflict();
  const values={...current?.values,[key]:value};if(Buffer.byteLength(JSON.stringify(values))>12*1024*1024)return res.sendStatus(413);
  try{
    if(!current)await store.insertOne({_id:id,version:1,values,updatedAt:new Date()});
    else {const result=await store.updateOne({_id:id,version},{$set:{values,updatedAt:new Date()},$inc:{version:1}});if(!result.modifiedCount)return conflict();}
  }catch(e){if(e.code===11000)return conflict();throw e;}
  log('saved',version+1);
  res.json({version:version+1});
}));
app.use((_req,res)=>res.status(404).json({error:'Not found'}));
app.use((err,req,res,next)=>{console.error('Request failed:',err.name);res.status(err.status||500).json({error:'Request failed'});});
return app;
}
