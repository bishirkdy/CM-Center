
function v139Mount(root,admin){
 state.v138CatalogArchive??=[];state.v138AdminHistory??=[];v134SyncBookCatalog();
 let group='Profile',kind='Profile',mode='Active';
 root.innerHTML='<div class="v139head"><strong>Status Management</strong><small>'+ (admin?'Protected Administration':'Read-only status and history')+'</small></div><nav data-g></nav><nav data-k></nav><nav data-m></nav><section><input data-q placeholder="Search name, serial or type"><div data-export140></div><div data-r></div></section>';
 const q=root.querySelector('[data-q]'),out=root.querySelector('[data-r]');
 const catalog=k=>k==='Book Serial'?state.bookSerials:k==='Book Type'?state.bookTypes:bxStore().types;
 const norm=x=>String(x??'').toLowerCase();
 function tabs(sel,values,current,fn){const n=root.querySelector(sel);n.replaceChildren();for(const v of values){const b=document.createElement('button');b.type='button';b.textContent=v;b.className=v===current?'chosen':'';b.onclick=()=>{fn(v);draw()};n.append(b);}}
 function change(r){if(!admin||!v116Unlocked)return;const target=r.arch?'Active':'Archive';const reason=prompt((r.arch?'Reactivate':'Archive')+' '+r.name+' — Reason (required)');if(!reason?.trim())return showToast('Reason is required');if(r.p){const p=r.p;if(r.arch&&p.reactivatedTo&&state.profiles.some(x=>x.id===p.reactivatedTo))return showToast('Already reactivated');const count=state.profiles.length,old=p.status;setProfileStatusAction(p.id,target);if(count===state.profiles.length&&old===p.status)return;}else{const a=catalog(kind);if(r.arch){state.v138CatalogArchive=state.v138CatalogArchive.filter(x=>!(x.kind===kind&&norm(x.value)===norm(r.name)));state.v116Trash=(state.v116Trash||[]).filter(x=>!(x.kind==='type'&&x.tab===(kind==='Box Type'?'Box':'Books')&&norm(x.type)===norm(r.name)));if(!a.some(x=>norm(x)===norm(r.name)))a.push(r.name);}else{state.v138CatalogArchive.push({kind,value:r.name,date:todayFormatted()});for(let i=a.length-1;i>=0;i--)if(norm(a[i])===norm(r.name))a.splice(i,1);}}state.v138AdminHistory.unshift({kind,value:r.name,profileId:r.p?.id,action:r.arch?'Reactive':'Archive',fromStatus:r.arch?'Archived':(r.p?.reactivatedFrom?'Reactivated':'Active'),toStatus:r.arch?'Reactivated':'Archived',timestamp:new Date().toISOString(),date:new Date().toLocaleString(),reason:reason.trim()});saveState();draw();}
 function row(name,status,detail,action,history){if(!norm(name+' '+detail).includes(norm(q.value)))return;const a=document.createElement('article'),d=document.createElement('div'),n=document.createElement('strong'),m=document.createElement('small'),b=document.createElement('span');n.textContent=name;m.textContent=detail;b.textContent=status;b.className=status==='Archive'?'arch':'';d.append(n,m);a.append(d,b);if(action){const c=document.createElement('button');c.type='button';c.textContent=status==='Archive'?'Reactivate':'Archive';c.onclick=action;a.append(c);}if(history){const v=document.createElement('button');v.type='button';v.textContent='View Reason';v.onclick=()=>{const dlg=document.createElement('dialog');const h=document.createElement('h3'),t=document.createElement('p'),c=document.createElement('button');h.textContent=name+' — '+history.action;t.textContent=history.date+' · '+(history.reason||'Not recorded');c.textContent='Close';c.onclick=()=>dlg.close();dlg.append(h,t,c);document.body.append(dlg);dlg.onclose=()=>dlg.remove();dlg.showModal();};a.append(v);}out.append(a);}
 function draw(){tabs('[data-g]',['Profile','Books','Box'],group,v=>{group=v;kind=v==='Profile'?'Profile':v==='Books'?'Book Serial':'Box Type';q.value='';});tabs('[data-k]',group==='Books'?['Book Serial','Book Type']:group==='Box'?['Box Type']:[],kind,v=>{kind=v;q.value='';});tabs('[data-m]',['Active','Archive','Reactive','History'],mode,v=>mode=v);out.replaceChildren();const logs=state.v138AdminHistory.filter(h=>h.kind===kind);let rows=kind==='Profile'?state.profiles.map(p=>({name:p.name,p,arch:p.status==='Archive',react:!!p.reactivatedFrom,created:p.subData?.personal?.joiningDate,archDate:p.subData?.personal?.archiveDate})): [...catalog(kind).map(name=>({name,arch:false})),...state.v138CatalogArchive.filter(x=>x.kind===kind).map(x=>({name:x.value,arch:true,archDate:x.date})),...(state.v116Trash||[]).filter(x=>kind!=='Book Serial'&&x.kind==='type'&&x.tab===(kind==='Box Type'?'Box':'Books')).map(x=>({name:x.type,arch:true,archDate:x.date}))];
 if(kind!=='Profile')rows=rows.filter((r,i)=>rows.findIndex(x=>norm(x.name)===norm(r.name)&&x.arch===r.arch)===i);for(const r of rows){const hs=logs.filter(h=>kind==='Profile'?String(h.profileId)===String(r.p.id)|| (r.p.reactivatedFrom&&String(h.profileId)===String(r.p.reactivatedFrom)&&['Reactive','Active'].includes(h.action)):norm(h.value)===norm(r.name));if(kind!=='Profile'){r.react=hs.some(h=>['Active','Reactive'].includes(h.action));r.created=hs.find(h=>h.action==='Created')?.date;}if(mode==='History'){row(r.name,'Created',(kind==='Profile'?'Joining: ':'Created: ')+(r.created||'Not recorded'));if(r.archDate&&!hs.some(h=>h.action==='Archive'))row(r.name,'Archive',r.archDate+' · Reason not recorded');continue;}if(mode==='Active'&&!r.arch||mode==='Archive'&&r.arch||mode==='Reactive'&&!r.arch&&r.react){const h=hs.find(h=>mode==='Archive'?h.action==='Archive':['Active','Reactive'].includes(h.action));row(r.name,mode,[r.p?.mobile,r.created,r.archDate,h?'Reason: '+(h.reason||'Not recorded'):''].filter(Boolean).join(' · '),admin?()=>change(r):null,h);}}
 if(mode==='History')for(const h of logs)row(h.value,h.action==='Active'?'Reactive':h.action,h.date+' · Reason: '+(h.reason||'Not recorded'));if(!out.children.length)out.textContent='No records';}
 q.oninput=draw;if(!admin){const ex=root.querySelector('[data-export140]');ex.innerHTML=renderSheetActionToolbar('status140');ex.onclick=e=>handleSheetAction(e,ex,group+' — '+kind+' — '+mode,['Name / Type / Serial','Status','Date / Details / Reason'],[...out.querySelectorAll('article')].map(a=>[a.querySelector('strong').textContent,a.querySelector('span').textContent,a.querySelector('small').textContent]),sheetBase(kind+'_'+mode));}draw();}
buildStatusTabHtml=function(){return '<div id="v139main" class="v139status"></div>';};
bindStatusTabEvents=function(){const r=document.getElementById('v139main');if(r)v139Mount(r,false);};
v116Panel=function(){const d=document.createElement('dialog');d.className='v138admin v139status';document.body.append(d);const close=document.createElement('button');close.textContent='Close ×';close.onclick=()=>d.close();const users=document.createElement('button');users.type='button';users.textContent='Users';users.onclick=()=>cmUsersPanel();const r=document.createElement('div');d.append(close,users,r);v139Mount(r,true);d.onclose=()=>{v116Unlocked=false;d.remove();renderView();};d.showModal();};

function cmUsersPanel(){
  if(!cmIsAdmin())return showToast('Administrator access required');
  const token=sessionStorage.getItem(CM_TOKEN_KEY);
  const api=async(method,path,body)=>{
    const response=await fetch(CM_API+path,{method,headers:{Authorization:'Bearer '+token,'X-CM-Client':'v252',...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});
    const data=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(data.error||('Request failed ('+response.status+')'));
    return data;
  };
  const roles=['admin','office','management','field_executive','cashier'];
  const d=document.createElement('dialog');d.style.cssText='width:92%;max-width:780px;max-height:88vh;overflow:auto;padding:16px';
  d.innerHTML=`<header style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h2 style="margin:0">Staff Users</h2><button data-close type="button">Close ×</button></header><form data-create style="display:grid;gap:8px;margin:14px 0;padding:12px;border:1px solid #cbd5e1;border-radius:8px"><strong>Add user</strong><label>Username <input name="username" required pattern="[a-z0-9][a-z0-9._-]{2,63}" autocomplete="off"></label><label>Password <input name="password" type="password" minlength="12" required autocomplete="new-password"></label><label>Role <select name="role">${roles.map(role=>`<option value="${role}">${role}</option>`).join('')}</select></label><label>Linked profile <select name="profileId"><option value="">None</option>${state.profiles.map(p=>`<option value="${esc(p.id)}">${esc(p.name)} — ${esc(p.subData?.work?.department||'')}</option>`).join('')}</select></label><button type="submit">Create user</button><p data-error role="alert" style="color:#b91c1c;margin:0"></p></form><div data-list></div>`;
  document.body.append(d);
  d.querySelector('[data-close]').onclick=()=>d.close();d.onclose=()=>d.remove();
  const list=d.querySelector('[data-list]'),error=d.querySelector('[data-error]'),form=d.querySelector('[data-create]');
  async function draw(){
    list.textContent='Loading…';
    try{
      const {users}=await api('GET','/api/users');
      error.textContent='';list.replaceChildren();
      for(const user of users){
        const row=document.createElement('article');row.style.cssText='display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px;border-bottom:1px solid #e2e8f0';
        const name=document.createElement('strong');name.textContent=user.username;
        const role=document.createElement('select');role.innerHTML=roles.map(value=>`<option value="${value}" ${value===user.role?'selected':''}>${value}</option>`).join('');
        const link=document.createElement('select');link.innerHTML='<option value="">No profile</option>'+state.profiles.map(p=>`<option value="${esc(p.id)}" ${String(p.id)===String(user.profileId)?'selected':''}>${esc(p.name)}</option>`).join('');
        const status=document.createElement('span');status.textContent=user.active?'Active':'Disabled';status.style.cssText='font-weight:700;color:'+(user.active?'#166534':'#b91c1c');
        const reset=document.createElement('button');reset.type='button';reset.textContent='Reset password';reset.onclick=async()=>{const password=prompt('New password for '+user.username+' (12+ characters)');if(!password)return;try{await api('PATCH','/api/users/'+encodeURIComponent(user.username),{password});showToast('Password updated');}catch(e){alert(e.message);}};
        const save=document.createElement('button');save.type='button';save.textContent='Save';save.onclick=async()=>{try{await api('PATCH','/api/users/'+encodeURIComponent(user.username),{role:role.value,profileId:link.value||null});showToast('User updated');draw();}catch(e){alert(e.message);}};
        const toggle=document.createElement('button');toggle.type='button';toggle.textContent=user.active?'Disable':'Enable';toggle.onclick=async()=>{try{await api('PATCH','/api/users/'+encodeURIComponent(user.username),{active:!user.active});draw();}catch(e){alert(e.message);}};
        row.append(name,role,link,status,reset,save,toggle);list.append(row);
      }
      if(!users.length)list.textContent='No users';
    }catch(e){list.textContent='';error.textContent=e.message;}
  }
  form.onsubmit=async event=>{
    event.preventDefault();error.textContent='';
    const data=Object.fromEntries(new FormData(form));
    try{
      await api('POST','/api/users',{username:data.username,password:data.password,role:data.role,profileId:data.profileId||null});
      form.reset();draw();
    }catch(e){error.textContent=e.message;}
  };
  draw();d.showModal();
}
window.cmUsersPanel=cmUsersPanel;
