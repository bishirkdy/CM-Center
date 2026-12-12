let v259FocusedGroup=null;
const v259GroupTabs={Overview:['Overview'],Contacts:['Profile','People'],Inventory:['Book','Box'],Transactions:['Bill','Payments','Voucher','Digital Receipts'],Accounts:['Day Book','Cash Book','Handover'],Management:['Category','Status','Reports','Special Note'],Resources:['Resources'],Search:['Search']};
const v259OldRenderTabs=renderTabs;
const v259OldGoTab=goTab;
goTab=function(name){if(v259FocusedGroup&&!(v259GroupTabs[v259FocusedGroup]||[]).includes(name))v259FocusedGroup=null;return v259OldGoTab(name);};
renderTabs=function(){
 v259OldRenderTabs();
 const bar=document.getElementById('tabsBar');
 if(!bar)return;
 document.body.classList.toggle('v259-focused',!!v259FocusedGroup);
 for(const btn of bar.querySelectorAll('[data-v163-group]')){
  const group=btn.dataset.v163Group;
  btn.toggleAttribute('data-v259-current',group===v259FocusedGroup);
  btn.setAttribute('aria-pressed',String(group===v259FocusedGroup));
  btn.onclick=()=>{
   if(v259FocusedGroup===group){v259FocusedGroup=null;v164Group=null;renderTabs();renderView();return;}
   v259FocusedGroup=group;
   v164Group=null;
   const available=allowedTabs(),members=(v259GroupTabs[group]||[]).filter(tab=>!available||available.includes(tab));
   if(!members.includes(state.activeTab))state.activeTab=members[0]||state.activeTab;
   if(group==='Overview')v209Overview=true;
   saveState('navigation');
   renderTabs();renderView();
  };
 }
};
renderTabs();
