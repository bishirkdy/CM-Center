const idPattern=/^[A-Za-z0-9_-]{8,80}$/;
const mainKey='CM_MEMORIAL_CENTRE_MADAVOOR_V165_PROFILE_PEOPLE_ONLY';
const amount=value=>Number.isFinite(Number(value))&&Number(value)>=0?Math.round(Number(value)*100)/100:NaN;
const allowedProfile=p=>['office','management'].includes(String(p?.subData?.work?.department||'').trim().toLowerCase());
const today=()=>{const d=new Date();return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear();};

export function registerDigitalReceiptRoutes(app,store,requireRole,wrap){
  const authorize=(req,p)=>req.user.role==='admin'||req.user.role==='cashier'||(String(req.user.profileId||'')===String(p.id)&&req.user.role===String(p.subData?.work?.department||'').trim().toLowerCase());
  const load=async()=>{const doc=await store.findOne({_id:'main'});const raw=doc?.values?.[mainKey];if(!raw)return {doc:null,state:null};try{return {doc,state:JSON.parse(raw)};}catch{return {doc:null,state:null};}};
  async function update(mutator,res){
    for(let attempt=0;attempt<5;attempt++){
      const {doc,state}=await load();if(!doc||!state)return res.status(409).json({error:'Initialize the shared state before recording receipts.'});
      const d=state.digitalReceipts??={};for(const key of ['books','receipts','moves','handover','purposes','models'])d[key]??=[];
      const result=mutator(state,d);
      if(result.status)return res.status(result.status).json({error:result.error});
      if(result.duplicate)return res.json({ok:true,duplicate:true,record:result.record,version:doc.version});
      const values={...doc.values,[mainKey]:JSON.stringify(state)};
      if(Buffer.byteLength(JSON.stringify(values))>12*1024*1024)return res.status(413).json({error:'Snapshot size limit exceeded.'});
      const saved=await store.updateOne({_id:'main',version:doc.version},{$set:{values,updatedAt:new Date()},$inc:{version:1}});
      if(saved.modifiedCount)return res.json({ok:true,record:result.record,version:doc.version+1});
    }
    return res.status(409).json({error:'Concurrent update. Please retry.'});
  }
  app.get('/api/digital-receipts/:profileId',requireRole('admin','office','management','cashier'),wrap(async(req,res)=>{
    const {doc,state}=await load();if(!doc||!state)return res.status(404).json({error:'No saved state.'});
    const pid=req.params.profileId,p=state.profiles?.find(x=>String(x.id)===pid);
    if(!p||!allowedProfile(p))return res.status(404).json({error:'Profile not available.'});
    if(!authorize(req,p))return res.status(403).json({error:'Forbidden'});
    const d=state.digitalReceipts||{},own=list=>(list||[]).filter(x=>String(x.pid)===pid);
    return res.json({profile:{id:p.id,name:p.name,department:p.subData.work.department},books:own(d.books),receipts:own(d.receipts),handover:own(d.handover),moves:own(d.moves),purposes:(d.purposes||[]).filter(x=>!x.ownerId||req.user.role==='admin'||String(x.ownerId)===pid),models:(d.models||[]),message:d.message||''});
  }));
  app.post('/api/digital-receipts/purposes',requireRole('admin','office','management'),wrap(async(req,res)=>{
    const {requestId,name}=req.body||{};
    if(!idPattern.test(String(requestId||''))||!String(name||'').trim()||String(name).length>120)return res.status(400).json({error:'Enter a valid Purpose name.'});
    return update((state,d)=>{
      const ownerId=req.user.role==='admin'?null:String(req.user.profileId||''),profile=ownerId?state.profiles?.find(x=>String(x.id)===ownerId):null;
      if(ownerId&&(!profile||!allowedProfile(profile)||!authorize(req,profile)))return {status:403,error:'No authorized Profile is linked to this account.'};
      const previous=d.purposes.find(x=>x.requestId===requestId);
      if(previous)return previous.name===String(name).trim()&&previous.ownerId===ownerId?{duplicate:true,record:previous}:{status:409,error:'Purpose request ID already used.'};
      if(d.purposes.some(x=>x.ownerId===ownerId&&x.name.toLowerCase()===String(name).trim().toLowerCase()))return {status:409,error:'Purpose already exists.'};
      const record={id:'DP_'+requestId,requestId,name:String(name).trim(),ownerId,creator:req.user.username,department:profile?.subData?.work?.department||'Admin',createdAt:new Date().toISOString()};
      d.purposes.push(record);return {record};
    },res);
  }));
  app.post('/api/digital-receipts/settings',requireRole('admin'),wrap(async(req,res)=>{
    const message=req.body?.message;
    if(typeof message!=='string'||message.length>2000)return res.status(400).json({error:'Invalid common message.'});
    return update((state,d)=>{d.message=message;return {record:{message}};},res);
  }));
  app.post('/api/digital-receipts/payments',requireRole('admin','office','management'),wrap(async(req,res)=>{
    const {profileId,bookId,requestId,name,mobile,place,description,cash,bank,purposes}=req.body||{};
    if(!idPattern.test(String(requestId||''))||!bookId||!profileId)return res.status(400).json({error:'Invalid receipt request.'});
    const cashAmount=amount(cash),bankAmount=amount(bank);
    if(!Number.isFinite(cashAmount)||!Number.isFinite(bankAmount)||cashAmount+bankAmount<=0||cashAmount+bankAmount>100000000)return res.status(400).json({error:'Enter valid Cash and Bank amounts.'});
    if(!String(name||'').trim()||String(name).length>200||!String(mobile||'').trim()||String(mobile).length>30||!String(place||'').trim()||String(place).length>200||String(description||'').length>500)return res.status(400).json({error:'Enter valid customer name, mobile and place.'});
    return update((state,d)=>{
      const p=state.profiles?.find(x=>String(x.id)===String(profileId));
      if(!p||!allowedProfile(p))return {status:404,error:'Profile not available.'};
      if(!authorize(req,p)||req.user.role==='cashier')return {status:403,error:'Forbidden'};
      const previous=d.receipts.find(x=>x.requestId===requestId);
      if(previous){
        const requested=Array.isArray(purposes)?purposes.map(x=>({id:x.id,amount:x.amount==null?amount(cashAmount+bankAmount):amount(x.amount)})):[];
        const saved=(previous.purposes||[]).map(x=>({id:x.id,amount:x.amount}));
        return String(previous.pid)===String(profileId)&&String(previous.bookId)===String(bookId)&&previous.name===String(name).trim()&&previous.cash===cashAmount&&previous.bank===bankAmount&&JSON.stringify(requested)===JSON.stringify(saved)?{duplicate:true,record:previous}:{status:409,error:'Request ID already used for a different payment.'};
      }
      const book=d.books.find(x=>String(x.id)===String(bookId)&&String(x.pid)===String(profileId));
      if(!book||book.status!=='Issued')return {status:409,error:'Book is not currently issued to this profile.'};
      let allocations=[];
      if(purposes!==undefined){
        if(!Array.isArray(purposes)||!purposes.length||purposes.length>50)return {status:400,error:'Select at least one valid Purpose.'};
        const ids=new Set();
        for(const item of purposes){
          const purpose=d.purposes.find(x=>x.id===item?.id&&(!x.ownerId||String(x.ownerId)===String(profileId)));
          if(!purpose||ids.has(purpose.id))return {status:400,error:'Duplicate or unavailable Purpose.'};
          ids.add(purpose.id);
          if(purposes.length>1&&item.amount==null)return {status:400,error:'Enter each Purpose amount.'};
          const value=purposes.length===1&&item.amount==null?amount(cashAmount+bankAmount):amount(item.amount);
          if(!Number.isFinite(value))return {status:400,error:'Enter valid Purpose amounts.'};
          allocations.push({id:purpose.id,name:purpose.name,amount:value,ownerId:purpose.ownerId,creator:purpose.creator,department:purpose.department});
        }
        if(allocations.reduce((n,x)=>n+x.amount,0)>cashAmount+bankAmount+0.005)return {status:400,error:'Purpose amounts cannot exceed the Receipt total.'};
      }
      const first=Number(book.first),last=Number(book.last);
      if(!Number.isSafeInteger(first)||!Number.isSafeInteger(last)||first>last)return {status:409,error:'Book leaf range is invalid.'};
      const used=new Set(d.receipts.filter(x=>String(x.bookId)===String(bookId)||(!x.bookId&&String(x.pid)===String(profileId)&&String(x.book)===String(book.no))).map(x=>Number(x.leaf)));
      let leaf=first;while(leaf<=last&&used.has(leaf))leaf++;
      if(leaf>last)return {status:409,error:'All leaves are already used.'};
      const model=(d.models||[]).filter(x=>String(x.type).toLowerCase()===String(book.type).toLowerCase()).at(-1);
      const record={id:'DR_'+requestId,requestId,bookId:book.id,pid:String(profileId),book:book.no,type:book.type,leaf,date:today(),at:new Date().toISOString(),name:String(name).trim(),mobile:String(mobile||'').trim(),place:String(place||'').trim(),description:String(description||'').trim(),cash:cashAmount,bank:bankAmount,purposes:allocations,receiver:req.user.username,modelId:model?.id||null};
      d.receipts.push(record);
      if(leaf===last){book.status='Collected';book.returnedAt=new Date().toISOString();d.moves.push({id:'DR_RETURN_'+requestId,pid:String(profileId),date:record.date,at:book.returnedAt,kind:'Return',automatic:true,ids:[book.id],cash:0});}
      return {record};
    },res);
  }));
  app.post('/api/digital-receipts/handover',requireRole('cashier'),wrap(async(req,res)=>{
    const {profileId,requestId}=req.body||{};
    if(!profileId||!idPattern.test(String(requestId||'')))return res.status(400).json({error:'Invalid handover request.'});
    return update((state,d)=>{
      const p=state.profiles?.find(x=>String(x.id)===String(profileId));
      if(!p||!allowedProfile(p))return {status:404,error:'Profile not available.'};
      const previous=d.handover.find(x=>x.requestId===requestId);
      if(previous)return String(previous.pid)===String(profileId)?{duplicate:true,record:previous}:{status:409,error:'Request ID already used.'};
      const sum=(list,key)=>(list||[]).filter(x=>String(x.pid)===String(profileId)).reduce((s,x)=>s+Number(x[key]||0),0);
      const cash=amount(sum(d.receipts,'cash')-sum(d.handover,'cash'));
      const bank=amount(sum(d.receipts,'bank')-sum(d.handover,'bank'));
      if(!Number.isFinite(cash)||!Number.isFinite(bank)||cash+bank<=0)return {status:409,error:'No pending handover.'};
      const record={id:'DR_HAND_'+requestId,requestId,pid:String(profileId),profileName:p.name,department:p.subData.work.department,cash,bank,total:amount(cash+bank),date:today(),at:new Date().toISOString(),cashier:req.user.username,status:'Completed'};
      d.handover.push(record);return {record};
    },res);
  }));
}
