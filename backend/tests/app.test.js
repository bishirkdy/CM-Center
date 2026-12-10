import test from 'node:test';
import assert from 'node:assert/strict';
import {createApp} from '../src/app.js';
function fakeDb(){const collections=new Map();return {collection(name){if(!collections.has(name))collections.set(name,new Map());const data=collections.get(name);return {async createIndex(){},async findOne(q){const d=data.get(q._id);if(!d||q.version!==undefined&&d.version!==q.version||q.username!==undefined&&d.username!==q.username||q.expiresAt&&d.expiresAt<=q.expiresAt.$gt)return null;return structuredClone(d);},async insertOne(d){if(data.has(d._id))throw Object.assign(Error('duplicate'),{code:11000});data.set(d._id,structuredClone(d));},async updateOne(q,u){const d=data.get(q._id);if(!d||d.version!==q.version)return {modifiedCount:0};Object.assign(d,structuredClone(u.$set));d.version+=u.$inc.version;return {modifiedCount:1};},async deleteOne(q){data.delete(q._id);}};}};}
test('auth, CORS, state persistence and stale write protection (in-memory DB)',async()=>{
 const app=await createApp({db:fakeDb(),username:'admin',password:'test-only-long-password'});
 const server=app.listen(0,'127.0.0.1');await new Promise(resolve=>server.once('listening',resolve));
 const root=`http://127.0.0.1:${server.address().port}`;
 const request=(path,options={})=>fetch(root+path,{...options,headers:{'X-CM-Client':'v252','Content-Type':'application/json',...options.headers}});
 try{
  assert.equal((await request('/health')).status,200);
  assert.equal((await request('/api/state')).status,401);
  assert.equal((await request('/api/auth/login',{method:'POST',body:JSON.stringify({username:'admin',password:'wrong'})})).status,401);
  const response=await request('/api/auth/login',{method:'POST',body:JSON.stringify({username:'admin',password:'test-only-long-password'})});assert.equal(response.status,200);
  const {token}=await response.json(), headers={Authorization:`Bearer ${token}`};
  assert.equal((await request('/api/state',{headers:{...headers,Origin:'https://not-allowed.example'}})).status,403);
  const preflight=await request('/api/state',{method:'OPTIONS',headers:{Origin:'http://localhost:5173'}});assert.equal(preflight.status,204);assert.equal(preflight.headers.get('Access-Control-Allow-Origin'),'http://localhost:5173');
   const payload={version:0,key:'CM_MEMORIAL_CENTRE_MADAVOOR_V165_PROFILE_PEOPLE_ONLY',value:'{"profiles":[]}'};
   assert.equal((await request('/api/state',{method:'PUT',headers,body:JSON.stringify(payload)})).status,200);
   const saved=await (await request('/api/state',{headers})).json();assert.equal(saved.version,1);assert.equal(saved.values[payload.key],payload.value);
   const secondLogin=await request('/api/auth/login',{method:'POST',body:JSON.stringify({username:'admin',password:'test-only-long-password'})});
   const {token:otherToken}=await secondLogin.json(), otherHeaders={Authorization:`Bearer ${otherToken}`};
   assert.equal((await (await request('/api/state',{headers:otherHeaders})).json()).version,1);
   const viewOnly={...payload,version:1,value:'{"profiles":[],"activeTab":"Reports","profileUi":{"searchQuery":"abc"}}'};
   assert.deepEqual(await (await request('/api/state',{method:'PUT',headers:otherHeaders,body:JSON.stringify(viewOnly)})).json(),{version:1});
   assert.equal((await (await request('/api/state',{headers})).json()).version,1);
   // An identical submission from a stale tab is harmless, but a genuine
   // concurrent change still requires a fresh read before it can be saved.
   assert.deepEqual(await (await request('/api/state',{method:'PUT',headers,body:JSON.stringify(payload)})).json(),{version:1});
   const changed={...payload,version:1,value:'{"profiles":[{"id":"first"}]}'}, stale={...payload,version:1,value:'{"profiles":[{"id":"second"}]}' };
   const simultaneous=await Promise.all([headers,otherHeaders].map(h=>request('/api/state',{method:'PUT',headers:h,body:JSON.stringify(changed)})));
   assert.deepEqual(await Promise.all(simultaneous.map(async r=>({status:r.status,...await r.json()}))),[{status:200,version:2},{status:200,version:2}]);
   assert.equal((await request('/api/state',{method:'PUT',headers:otherHeaders,body:JSON.stringify(stale)})).status,409);
   const final=await (await request('/api/state',{headers})).json();assert.equal(final.version,2);assert.equal(final.values[payload.key],changed.value);
   assert.equal((await request('/api/auth/logout',{method:'POST',headers})).status,200);
  assert.equal((await request('/api/state',{headers})).status,401);
 }finally{await new Promise(resolve=>server.close(resolve));}
});
