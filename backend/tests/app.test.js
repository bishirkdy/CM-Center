import test from 'node:test';
import assert from 'node:assert/strict';
import {createApp} from '../src/app.js';

function fakeDb(){
 const collections=new Map();
 const store=name=>{if(!collections.has(name))collections.set(name,new Map());return collections.get(name);};
 const matches=(doc,query)=>Object.entries(query).every(([key,value])=>{
  const actual=doc[key];
  if(value&&typeof value==='object'&&!Array.isArray(value)){
   if('$gt' in value)return actual>value.$gt;
   if('$gte' in value)return actual>=value.$gte;
   if('$lt' in value)return actual<value.$lt;
   if('$in' in value)return value.$in.includes(actual);
  }
  return actual===value;
 });
 return {collection(name){
  const data=store(name);
  return {
   async createIndex(){},
   async find(query={}){const rows=[...data.values()].filter(doc=>matches(doc,query)).map(doc=>structuredClone(doc));return {async toArray(){return rows;}};},
   async findOne(query){for(const doc of data.values())if(matches(doc,query))return structuredClone(doc);return null;},
   async insertOne(doc){if(data.has(doc._id))throw Object.assign(Error('duplicate'),{code:11000});data.set(doc._id,structuredClone(doc));return {insertedId:doc._id};},
   async updateOne(query,update){for(const doc of data.values()){if(!matches(doc,query))continue;if(update.$set)Object.assign(doc,structuredClone(update.$set));if(update.$inc)for(const [key,amount] of Object.entries(update.$inc))doc[key]=(doc[key]??0)+amount;return {modifiedCount:1};}return {modifiedCount:0};},
   async deleteOne(query){for(const [id,doc] of data){if(matches(doc,query)){data.delete(id);return {deletedCount:1};}}return {deletedCount:0};},
   async deleteMany(query){let count=0;for(const [id,doc] of data){if(matches(doc,query)){data.delete(id);count++;}}return {deletedCount:count};}
  };
 }};
}

const PASSWORD='test-only-long-password';

async function start(){
 const app=await createApp({db:fakeDb(),username:'admin',password:PASSWORD});
 const server=app.listen(0,'127.0.0.1');
 await new Promise(resolve=>server.once('listening',resolve));
 const root=`http://127.0.0.1:${server.address().port}`;
 const request=(path,options={})=>fetch(root+path,{...options,headers:{'X-CM-Client':'v252','Content-Type':'application/json',...options.headers}});
 const login=async(username= 'admin',password=PASSWORD)=>{
  const response=await request('/api/auth/login',{method:'POST',body:JSON.stringify({username,password})});
  return {response,data:await response.json()};
 };
 return {request,login,close:()=>new Promise(resolve=>server.close(resolve))};
}

test('auth, CORS, roles and state persistence (in-memory DB)',async()=>{
 const {request,login,close}=await start();
 try{
  assert.equal((await request('/health')).status,200);
  assert.equal((await request('/api/state')).status,401);
  assert.equal((await request('/api/auth/login',{method:'POST',body:JSON.stringify({username:'admin',password:'wrong'})})).status,401);

  const admin=await login();assert.equal(admin.response.status,200);assert.equal(admin.data.role,'admin');
  const headers={Authorization:`Bearer ${admin.data.token}`};
  assert.equal((await request('/api/state',{headers:{...headers,Origin:'https://not-allowed.example'}})).status,403);
  const preflight=await request('/api/state',{method:'OPTIONS',headers:{Origin:'http://localhost:5173'}});
  assert.equal(preflight.status,204);assert.equal(preflight.headers.get('Access-Control-Allow-Origin'),'http://localhost:5173');

  // Admin manages staff accounts. Passwords are never returned.
  const created=await request('/api/users',{method:'POST',headers,body:JSON.stringify({username:'office1',password:'office-password-1',role:'office',profileId:'P_1'})});
  assert.equal(created.status,201);const createdUser=(await created.json()).user;
  assert.deepEqual(createdUser,{username:'office1',role:'office',profileId:'P_1',active:true});
  assert.equal((await request('/api/users',{method:'POST',headers,body:JSON.stringify({username:'office1',password:'office-password-1',role:'office'})})).status,409);
  assert.equal((await request('/api/users',{method:'POST',headers,body:JSON.stringify({username:'bad name',password:'office-password-1',role:'office'})})).status,400);
  assert.equal((await request('/api/users',{method:'POST',headers,body:JSON.stringify({username:'short',password:'short',role:'office'})})).status,400);

  const office=await login('office1','office-password-1');assert.equal(office.data.role,'office');
  const officeHeaders={Authorization:`Bearer ${office.data.token}`};
  assert.equal((await (await request('/api/auth/session',{headers:officeHeaders})).json()).role,'office');
  assert.equal((await request('/api/users',{headers:officeHeaders})).status,403);
  assert.equal((await request('/api/users',{method:'POST',headers:officeHeaders,body:JSON.stringify({username:'cashier1',password:'cashier-password-1',role:'cashier'})})).status,403);
  const payload={version:0,key:'CM_MEMORIAL_CENTRE_MADAVOOR_V165_PROFILE_PEOPLE_ONLY',value:'{"profiles":[]}'};
  assert.equal((await request('/api/state',{method:'PUT',headers:officeHeaders,body:JSON.stringify(payload)})).status,403);

  // Only the seeded administrator exists, so it cannot demote itself.
  assert.equal((await request('/api/users/admin',{method:'PATCH',headers,body:JSON.stringify({role:'office'})})).status,409);

  // Changing a role revokes that user's sessions immediately.
  const promoted=await request('/api/users/office1',{method:'PATCH',headers,body:JSON.stringify({role:'management'})});
  assert.equal(promoted.status,200);assert.equal((await promoted.json()).user.role,'management');
  assert.equal((await request('/api/auth/session',{headers:officeHeaders})).status,401);
  const manager=await login('office1','office-password-1');assert.equal(manager.data.role,'management');

  // Deactivating an account blocks login and invalidates its sessions.
  const managerHeaders={Authorization:`Bearer ${manager.data.token}`};
  assert.equal((await request('/api/users/office1',{method:'PATCH',headers,body:JSON.stringify({active:false})})).status,200);
  assert.equal((await request('/api/auth/session',{headers:managerHeaders})).status,401);
  assert.equal((await login('office1','office-password-1')).response.status,401);

  assert.equal((await request('/api/state',{method:'PUT',headers,body:JSON.stringify(payload)})).status,200);
  const saved=await (await request('/api/state',{headers})).json();assert.equal(saved.version,1);assert.equal(saved.values[payload.key],payload.value);
  const secondLogin=await login();const otherHeaders={Authorization:`Bearer ${secondLogin.data.token}`};
  assert.equal((await (await request('/api/state',{headers:otherHeaders})).json()).version,1);
  const viewOnly={...payload,version:1,value:'{"profiles":[],"activeTab":"Reports","profileUi":{"searchQuery":"abc"}}'};
  assert.deepEqual(await (await request('/api/state',{method:'PUT',headers:otherHeaders,body:JSON.stringify(viewOnly)})).json(),{version:1});
  assert.equal((await (await request('/api/state',{headers})).json()).version,1);
  // An identical submission from a stale tab is harmless, but a genuine
  // concurrent change still requires a fresh read before it can be saved.
  assert.deepEqual(await (await request('/api/state',{method:'PUT',headers,body:JSON.stringify(payload)})).json(),{version:1});
  const changed={...payload,version:1,value:'{"profiles":[{"id":"first"}]}'},stale={...payload,version:1,value:'{"profiles":[{"id":"second"}]}' };
  const simultaneous=await Promise.all([headers,otherHeaders].map(header=>request('/api/state',{method:'PUT',headers:header,body:JSON.stringify(changed)})));
  assert.deepEqual(await Promise.all(simultaneous.map(async response=>({status:response.status,...await response.json()}))),[{status:200,version:2},{status:200,version:2}]);
  assert.equal((await request('/api/state',{method:'PUT',headers:otherHeaders,body:JSON.stringify(stale)})).status,409);
  const final=await (await request('/api/state',{headers})).json();assert.equal(final.version,2);assert.equal(final.values[payload.key],changed.value);
  assert.equal((await request('/api/auth/logout',{method:'POST',headers})).status,200);
  assert.equal((await request('/api/state',{headers})).status,401);
 }finally{await close();}
});
