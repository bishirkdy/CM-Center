    function v181SaveMixed() {
      ensureProfileStore();
      const pUi = v181Read();
      const cat = pUi.entryCategory || "profile";
      // Read live fields, including browser autofill, before validation.
      for (const [id, key] of Object.entries({payEntryPeopleNameInp:'entryPeopleName',payEntryPeopleMobInp:'entryPeopleMobile',payEntryNoteInp:'entryNote',payCashAmountInp:'cashAmount',payVoucherAmountInp:'voucherAmount',payEntryDateInp:'entryDate'})) {
        const el = document.getElementById(id);
        if (el) pUi[key] = el.value;
      }
      const dtVal = String(pUi.entryDate || "").trim() || todayFormatted();
      const direction = pUi.entryDirection === "pay" ? "pay" : "receive";
      const sign = direction === "receive" ? 1 : -1;

      const cashNum = parseNumericAmount(pUi.cashAmount);
      const voucherNum = parseNumericAmount(pUi.voucherAmount);
      const hasCashInput = String(pUi.cashAmount ?? "").trim() !== "";
      const hasVoucherInput = String(pUi.voucherAmount ?? "").trim() !== "";

      if (!hasCashInput && !hasVoucherInput) {
        showToast("Enter Cash or Voucher amount.");
        return;
      }

      const totalAbs = cashNum + voucherNum;
      const signedCash = (pUi.cashDirection === "pay" ? -1 : 1) * cashNum;
      const signedVoucher = (pUi.voucherDirection === "pay" ? -1 : 1) * voucherNum;
      const signedTotal = Math.round((signedCash + signedVoucher)*100)/100;
      const description = pUi.description.trim(); const note = String(pUi.entryNote || ""); const ledgerNote = "Description: " + (description || "No Description") + (note ? "\n" + note : "");

      if(cat==='profile'){const p=state.profiles.find(x=>x.id===pUi.entryProfileId)||state.profiles.find(x=>String(x.name).toLowerCase()===String(pUi.entryProfileName||'').trim().toLowerCase());if(!p){showToast('Select existing profile.');return;}if(!String(p.mobile||'').trim()){showToast('Profile Mobile Number is required.');return;}if(p.status==='Archive'){const l=p.subData.partner_ledger||{},a=Number(l.advance)||0,b=Number(l.balance)||0,net=a-b,next=net+signedTotal;if(cashNum<0||voucherNum<0||!net||Math.abs(next)>Math.abs(net)||net*next<0){showToast('Archived profile: outstanding settlement only.');return;}}}
      if (!Number.isFinite(cashNum) || !Number.isFinite(voucherNum) || cashNum < 0 || voucherNum < 0 || totalAbs <= 0) { showToast("Enter a valid positive payment amount."); return; }
      if (cat === "people") {
        const name = String(pUi.entryPeopleName || "").trim();
        const mobile = String(pUi.entryPeopleMobile || "").trim();
        if (!name) { showToast("Enter People name."); return; }
        const existing = state.people.find(x => String(x.name || "").trim().toLowerCase() === name.toLowerCase());
        if (!mobile) { showToast("Enter Mobile Number."); return; }
        if (existing && mobile && existing.mobile && String(existing.mobile).trim() !== mobile) { showToast("Name already exists with another mobile number. Check the details."); return; }
        if (!existing && state.people.some(x => String(x.mobile || "").trim() === mobile)) { showToast("Mobile already exists. Select the saved People name."); return; }
      }
      if (signedCash < 0 || signedVoucher < 0) {
        const availableCash = Math.max(0, Number(state.inHandCash) || 0);
        const availableVoucher = Math.max(0, Number(state.inHandVoucher) || 0);
        if (-signedCash > availableCash + 0.000001 || -signedVoucher > availableVoucher + 0.000001) {
          showToast("Insufficient funds. Available Cash: " + money(availableCash) + " | Voucher: " + money(availableVoucher));
          return;
        }
      }
      if(cat==='profile'){const selected=state.profiles.find(x=>String(x.id)===String(pUi.entryProfileId))||state.profiles.find(x=>String(x.name||'').trim().toLowerCase()===String(pUi.entryProfileName||'').trim().toLowerCase());if(!selected){showToast('Select existing profile.');return;}pUi.entryProfileId=selected.id;pUi.entryProfileName=selected.name;}
      // Update Hand Over in-hand cash & voucher
      state.inHandCash = Math.round(((Number(state.inHandCash) || 0) + signedCash)*100)/100;
      state.inHandVoucher = Math.round(((Number(state.inHandVoucher) || 0) + signedVoucher)*100)/100;
      handOverAmtVisible = true;
      

      state.payments.push({
        id: "PAY_" + Date.now(),
        date: dtVal,
        category: cat,
        name: cat === "profile" ? (state.profiles.find(p=>p.id===pUi.entryProfileId)?.name || pUi.entryProfileName || "") : (pUi.entryPeopleName || ""),
        direction: signedTotal < 0 ? "pay" : "receive", cashDirection:pUi.cashDirection, voucherDirection:pUi.voucherDirection, signedCash, signedVoucher, description,  mixedVoucher:true,
        cashAmount: cashNum,
        voucherAmount: voucherNum,
        amount: totalAbs,
        numericAmount: signedTotal, profileId: cat === "profile" ? pUi.entryProfileId : undefined, mobile: cat === "profile" ? state.profiles.find(p=>p.id===pUi.entryProfileId)?.mobile : pUi.entryPeopleMobile, note
      });

      if (cat === "profile") {
        let prof = state.profiles.find(p => p.id === pUi.entryProfileId) ||
                   state.profiles.find(p => String(p.name || "").toLowerCase() === String(pUi.entryProfileName || "").trim().toLowerCase());
        if (!prof) {
          const pName = String(pUi.entryProfileName || "").trim();
          if (!pName) {
            showToast("Select or search a Profile name.");
            return;
          }
          prof = {
            id: "PRF_" + Date.now(),
            name: pName,
            mobile: "",
            status: "Active",
            subData: defaultSubDataForProfile(pName, "")
          };
          state.profiles.push(prof);
        }


        const plObj = prof.subData.partner_ledger || { date: "", advance: "", balance: "", entries: [] };
        if (!Array.isArray(plObj.entries)) plObj.entries = [];

        const prevEntry = plObj.entries.length > 0 ? plObj.entries[plObj.entries.length - 1] : null;
        const prevAdvNum = parseNumericAmount(prevEntry ? (prevEntry.advance ?? "0") : (plObj.advance ?? "0"));
        const prevBalNum = parseNumericAmount(prevEntry ? (prevEntry.balance ?? "0") : (plObj.balance ?? "0"));

        // Receive increases advance; Pay increases balance.
        const adjusted = v162Ledger(prevAdvNum,prevBalNum,signedTotal);
        const nextAdvNum = adjusted.advance;
        const nextBalNum = adjusted.balance;

        const nextAdvStr = String(nextAdvNum);
        const nextBalStr = String(nextBalNum);

        plObj.date = dtVal;
        plObj.advance = nextAdvStr;
        plObj.balance = nextBalStr;
        plObj.entries.push({
          id: "PL_" + Date.now(),
          date: dtVal,
          advance: nextAdvStr,
          balance: nextBalStr, description, note:ledgerNote
        });
        prof.subData.partner_ledger = plObj;

        if (state.profileUi.draftsByProfile && state.profileUi.draftsByProfile[prof.id]) {
          state.profileUi.draftsByProfile[prof.id].partner_ledger = JSON.parse(JSON.stringify(plObj));
        }

        const prevProfRow = [...state.paymentsProfileSheet]
          .reverse()
          .find(r => r.profileId === prof.id);
        const prevSheetBal = parseNumericAmount(prevProfRow ? prevProfRow.balance : "0");
        const nextSheetBal = nextBalNum;

        state.paymentsProfileSheet.push({
          id: "PS_" + Date.now(),
          date: dtVal,
          profileId: prof.id,
          name: prof.name,
          kandunees: String(totalAbs),
          advance: String(nextAdvNum), balance: String(nextSheetBal), description, note:ledgerNote
        });

        v181Draft = {};
        saveState();
        showToast(`Payment added for ${prof.name} (${dtVal}). Partner Ledger updated.`);
        renderView();
        requestAnimationFrame(() => document.getElementById(cat === "profile" ? "payEntryProfileInp" : "payEntryPeopleNameInp")?.focus());
      } else {
        const pName = String(pUi.entryPeopleName || "").trim();
        const pMob = String(pUi.entryPeopleMobile || "").trim();
        if (!pName) {
          showToast("Enter People name.");
          return;
        }

        let existingPerson = state.people.find(x => String(x.name || "").trim().toLowerCase() === pName.toLowerCase());
        const resolvedMob = pMob || (existingPerson ? existingPerson.mobile : "") || "";
        if (!existingPerson) {
          existingPerson = {
            id: "PPL_" + Date.now(),
            name: pName,
            mobile: resolvedMob,
            date: dtVal
          };
          state.people.push(existingPerson);
        } else {
          if (resolvedMob) existingPerson.mobile = resolvedMob;
          existingPerson.date = dtVal;
        }

        // Advance = total amount (10,000), Balance = 0 (unless prior balance exists)
        const prevPersonTx = [...state.paymentsPeopleHistory]
          .reverse()
          .find(r => String(r.name || "").toLowerCase() === pName.toLowerCase());
        const prevAdv = parseNumericAmount(prevPersonTx ? (prevPersonTx.advance ?? prevPersonTx.advanceBalance ?? "0") : "0");
        const prevBal = parseNumericAmount(prevPersonTx ? (prevPersonTx.balance ?? "0") : "0");
        const prevCashBal = parseNumericAmount(prevPersonTx ? (prevPersonTx.cashBalance ?? "0") : "0");

        const adjusted = v162Ledger(prevAdv,prevBal,signedTotal);
        const nextAdv = adjusted.advance;
        const nextBal = adjusted.balance;
        const nextCashBal = prevCashBal + signedCash;

        state.paymentsPeopleHistory.push({
          id: "PPH_" + Date.now(),
          date: dtVal,
          name: pName,
          mobile: resolvedMob,
          advance: String(nextAdv),
          balance: String(nextBal),
          cashBalance: String(nextCashBal),
          advanceBalance: String(nextAdv), description, note:ledgerNote
        });

        v181Draft = {};
        saveState();
        showToast(`Payment added for ${pName} (${dtVal}). Advance: ${nextAdv}, Balance: ${nextBal}.`);
        renderView();
        requestAnimationFrame(() => document.getElementById(cat === "profile" ? "payEntryProfileInp" : "payEntryPeopleNameInp")?.focus());
      }
    }

function v196Descriptions(cat,name){const norm=x=>String(x||'').trim().toLowerCase();if(!norm(name))return [];return [...new Set((state.payments||[]).filter(p=>norm(p.category)===norm(cat)&&norm(p.name)===norm(name)).map(p=>String(p.description||'').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b));}
function v196Bind(input,box,owner,update){if(!input||!box)return;let chosen=false;function show(filter=false){const {cat,name}=owner(),q=filter?input.value.trim().toLowerCase():'';box.replaceChildren();for(const x of v196Descriptions(cat,name).filter(x=>x.toLowerCase().includes(q))){const b=document.createElement('button');b.type='button';b.textContent=x;b.onmousedown=e=>e.preventDefault();b.onclick=()=>{input.value=x;update(x);chosen=true;box.hidden=true;};box.append(b);}box.hidden=!box.children.length;}input.addEventListener('input',()=>{chosen=false;update(input.value);show(true);});for(const event of ['focus','click','mouseenter'])input.addEventListener(event,()=>{if(!chosen||event==='click'){chosen=false;show();}});input.addEventListener('blur',()=>{box.hidden=true;chosen=false;});input.parentElement.addEventListener('mouseleave',()=>{if(document.activeElement!==input)box.hidden=true;});box.addEventListener('mousedown',e=>e.preventDefault());input.addEventListener('keydown',e=>{if(e.key==='Escape')box.hidden=true;if(e.key==='Enter'){e.preventDefault();e.stopPropagation();show();}});}

let v181Draft={};
function v181Descriptions(){return [...new Set((state.payments||[]).map(p=>p.description).filter(Boolean))].sort();}
function v181Read(){const $=id=>document.getElementById(id),cat=$('v181Cat').value, name=$('v181Name').value.trim(),p=state.profiles.find(p=>p.name.toLowerCase()===name.toLowerCase());return {entryCategory:cat,entryProfileId:p?.id,entryProfileName:name,entryPeopleName:name,entryPeopleMobile:$('v181Mobile').value,entryDate:$('v181Date').value,cashAmount:$('v181Cash').value,voucherAmount:$('v181Voucher').value,cashDirection:$('v181CD').value,voucherDirection:$('v181VD').value,description:$('v181Desc').value,entryNote:$('v181Note').value};}
buildVoucherTabHtml=function(){const d=v181Draft;return `<div class="v184-voucher"><h2>Voucher</h2><div class="v184-layout"><section class="v184-details"><h3>Transaction details</h3><div class="vch-form-row"><div class="prof-field"><label>Date</label><input id="v181Date" value="${esc(d.entryDate||todayFormatted())}"></div><div class="prof-field"><label>Account Type</label><select id="v181Cat"><option value="profile">Profile</option><option value="people" ${d.entryCategory==='people'?'selected':''}>People</option></select></div><div class="prof-field"><label>Name *</label><input type="text" id="v181Name" placeholder="${d.entryCategory==='people'?'Enter name...':'Search profile name...'}" autocomplete="off" aria-autocomplete="list" value="${esc(d.entryProfileName||'')}"><div id="v181Names" role="listbox" hidden></div></div><div class="prof-field"><label>Mobile Number *</label><input type="tel" inputmode="tel" placeholder="Enter mobile number..." id="v181Mobile" ${d.entryCategory==='people'?'':'readonly'} value="${esc(d.entryPeopleMobile||'')}"></div></div><div class="prof-field"><label>Description</label><input id="v181Desc" autocomplete="off" aria-autocomplete="list" value="${esc(d.description||'')}" placeholder="Search or create description"><div id="v184Suggestions" role="listbox" hidden></div></div><div class="prof-field"><label>Note</label><textarea id="v181Note">${esc(d.entryNote||'')}</textarea></div></section><section class="v184-controller"><h3>Payment Controller</h3><div class="vch-form-row">${[['Cash','CD','Cash','pay'],['Voucher','VD','Voucher','receive']].map(([label,dir,key,def])=>`<div class="prof-field"><label>${label}</label><select id="v181${dir}"><option value="pay" ${(d[key.toLowerCase()+'Direction']||def)==='pay'?'selected':''}>Pay</option><option value="receive" ${(d[key.toLowerCase()+'Direction']||def)==='receive'?'selected':''}>Receive</option></select><input type="number" min="0" step="0.01" id="v181${key}" placeholder="Enter ${key}" value="${esc(d[key.toLowerCase()+'Amount']||'')}"></div>`).join('')}</div><div style="text-align:right;margin-top:10px"><button type="button" id="vchAddPaymentBtn" class="prof-save-btn">Add Payment</button></div></section></div></div>`;};
bindVoucherTabEvents=function(){const $=id=>document.getElementById(id);function names(){const profile=$('v181Cat').value==='profile';$('v181Name').placeholder=profile?'Search profile name...':'Enter name...';$('v181Mobile').readOnly=profile;const list=profile?state.profiles:state.people;const box=$('v181Names');box.replaceChildren();box.hidden=true;}function mobile(){const list=$('v181Cat').value==='profile'?state.profiles:state.people,p=list.find(p=>p.name.toLowerCase()===$('v181Name').value.trim().toLowerCase());if(p)$('v181Mobile').value=p.mobile||'';else if($('v181Cat').value==='profile')$('v181Mobile').value='';v181Draft=v181Read();}names();$('v181Cat').onchange=()=>{$('v181Name').value='';$('v181Mobile').value='';names();v181Draft=v181Read();};$('v181Name').onchange=mobile;const ni=$('v181Name'),nb=$('v181Names');function nameSuggest(){const q=ni.value.trim().toLowerCase(),list=$('v181Cat').value==='profile'?state.profiles:state.people;nb.replaceChildren();if(!q){nb.hidden=true;return;}list.filter(p=>p.name.toLowerCase().includes(q)).slice(0,50).forEach(p=>{const btn=document.createElement('button');btn.type='button';btn.innerHTML=v197Highlight(p.name,q);btn.onmousedown=e=>e.preventDefault();btn.onclick=()=>{ni.value=p.name;mobile();nb.hidden=true;};nb.append(btn);});if(!nb.children.length&&$('v181Cat').value==='profile'){const msg=document.createElement('div');msg.textContent='No Matches Found';msg.style.cssText='color:#b91c1c;padding:8px';nb.append(msg);}nb.hidden=!nb.children.length;}ni.addEventListener('input',nameSuggest);ni.addEventListener('focus',nameSuggest);ni.addEventListener('blur',()=>setTimeout(()=>nb.hidden=true,150));ni.addEventListener('keydown',e=>{if(e.key==='Escape')nb.hidden=true;});document.querySelectorAll('[id^="v181"]').forEach(x=>{if(x.matches('input,textarea,select'))x.addEventListener('input',()=>{v181Draft=v181Read();});});$('vchAddPaymentBtn').onclick=v181SaveMixed;v196Bind($('v181Desc'),$('v184Suggestions'),()=>({cat:$('v181Cat').value,name:$('v181Name').value}),()=>{v181Draft=v181Read();});};
const v181OldReports=v104Reports;v104Reports=function(){v181OldReports();const $=id=>document.getElementById(id),sel=$('r104Type'),old=sel.onchange;sel.add(new Option('Description','description181'));sel.onchange=()=>{if(sel.value!=='description181')return old();$('r104Filters').innerHTML=`<label>Description<input id="v181Query" list="v181ReportNames"><datalist id="v181ReportNames">${v181Descriptions().map(x=>`<option value="${esc(x)}"></option>`).join('')}</datalist></label><label>From<input type="date" id="v181From"></label><label>To<input type="date" id="v181To"></label><button id="v181Search">Search</button>`;function draw(){const q=$('v181Query').value.trim().toLowerCase(),h=['Date','Description','Name','Account','Cash Pay','Cash Receive','Voucher Pay','Voucher Receive','Net Payable'],rows=filterByDateRange((state.payments||[]).filter(p=>String(p.description||'No Description').toLowerCase().includes(q)),$('v181From').value,$('v181To').value).map(p=>{const c=p.signedCash??(p.direction==='pay'?-1:1)*Number(p.cashAmount||0),v=p.signedVoucher??(p.direction==='pay'?-1:1)*Number(p.voucherAmount||0);return [p.date,p.description||'No Description',p.name,p.category,Math.max(0,-c),Math.max(0,c),Math.max(0,-v),Math.max(0,v),c+v];});$('r104Body').innerHTML=renderSheetActionToolbar('description181')+bxTable(h,rows);bindSheetActionEvents('description181','Description Report',h,rows);}$('v181Search').onclick=draw;$('v181Query').oninput=draw;draw();};};

function v197Highlight(name,query){const n=String(name??''),q=String(query??'').trim().toLowerCase();if(!q)return esc(n);let out='',pos=0,i;while((i=n.toLowerCase().indexOf(q,pos))!==-1){out+=esc(n.slice(pos,i))+'<mark style="background:#fde68a;color:inherit;pointer-events:none">'+esc(n.slice(i,i+q.length))+'</mark>';pos=i+q.length;}return out+esc(n.slice(pos));}

let v209Overview=true;
function v209Added(c){return c.addedByName||state.profiles.find(p=>String(p.id)===String(c.addedById??c.pid))?.name||'Not recorded';}
function v209Transfer(root,id){const b=bxStore(),p=state.profiles.find(x=>String(x.id)===String(id));if(!p)return;const d=document.createElement('dialog');d.innerHTML=`<h3>Sheet Handover — ${esc(p.name)}</h3><label>Transfer To<select data-to><option value="">Select profile</option>${state.profiles.filter(x=>String(x.id)!==String(id)&&x.status!=='Archive').map(x=>`<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('')}</select></label><label>Reason<textarea data-reason></textarea></label><p>Transfer all current sheet customers. Previous collections remain with original profile.</p><button data-confirm>Confirm Handover</button> <button data-close>Cancel</button>`;document.body.append(d);d.querySelector('[data-close]').onclick=()=>d.close();d.onclose=()=>d.remove();d.querySelector('[data-confirm]').onclick=()=>{const to=d.querySelector('[data-to]').value,reason=d.querySelector('[data-reason]').value.trim(),dest=state.profiles.find(x=>String(x.id)===to&&x.status!=='Archive');if(!dest||!reason)return showToast('Select profile and enter reason');const cs=b.customers.filter(c=>String(c.pid)===String(id));if(!cs.length)return showToast('No customers to transfer');if(!confirm('Transfer '+cs.length+' customers?'))return;const date=new Date().toISOString(),log={id:v94Id(),date,from:id,to,fromName:p.name,toName:dest.name,reason,customers:cs.map(c=>({id:c.id,name:c.name,addedBy:v209Added(c)})),oldRows:v94Rows(id).filter(r=>cs.some(c=>String(c.id)===String(r.customerId))).map(r=>({...r}))};for(const c of cs){c.addedByName=v209Added(c);c.addedById??=c.pid;c.handoverFrom=id;c.pid=to;}(b.sheetHandovers??=[]).push(log);saveState();d.close();v94Sheet(root,id);showToast('Sheet handed over');};d.showModal();}


const v212ReportsPrevious=v104Reports;
v104Reports=function(){
 v212ReportsPrevious();const sel=document.getElementById('r104Type'),prev=sel.onchange;
 sel.add(new Option('Profile to Archive — Reason Report','archive221'));
 sel.add(new Option('Profile to Reactivate — Reason Report','reactive221'));
 sel.onchange=function(){if(!['archive221','reactive221'].includes(sel.value))return prev?.call(this);
 const archive=sel.value==='archive221', title=archive?'Profile to Archive — Reason Report':'Profile to Reactivate — Reason Report';
 const f=document.getElementById('r104Filters'),root=document.getElementById('r104Body');
 const records=(state.v138AdminHistory||[]).filter(x=>x.kind==='Profile'&&x.action===(archive?'Archive':'Reactive'));
 const names=[...new Set(records.map(x=>String(x.value||'')))].filter(Boolean).sort((a,b)=>a.localeCompare(b));
 f.innerHTML=`<label>Profile<select data-name><option value="">All Profiles</option>${names.map(n=>`<option value="${esc(n)}">${esc(n)}</option>`).join('')}</select></label><label>From Date<input data-from type="date"></label><label>To Date<input data-to type="date"></label>`;
 const val=k=>f.querySelector('[data-'+k+']').value;
 function draw(){const from=val('from'),to=val('to'),q=val('name');if(from&&to&&from>to){root.textContent='Select a valid date range.';return;}
 const h=['Profile Name','Date','Previous Status','New Status','Reason'];
 const rows=records.map(x=>{let day='';const dt=new Date(x.timestamp||x.date);if(!isNaN(dt))day=dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0')+'-'+String(dt.getDate()).padStart(2,'0');return {day,row:[x.value||'',x.date||'',x.fromStatus||(archive?'Active / Reactivated':'Archived'),x.toStatus||(archive?'Archived':'Reactivated'),x.reason||'Not recorded']};}).filter(x=>(!q||x.row[0]===q)&&(!from||x.day&&x.day>=from)&&(!to||x.day&&x.day<=to)).map(x=>x.row);
 v85RenderReport(root,title,h,rows);root.insertAdjacentHTML('afterbegin','<h3>'+esc(title)+'</h3>');if(!rows.length)root.insertAdjacentHTML('beforeend','<p>No matching status records.</p>');
 }f.oninput=draw;f.onchange=draw;draw();
 };
};

const v220Kinds=[['Office Assets','▣'],['Documents & Registers','▤'],['Printable Files','▧']];
function v220Data(){return state.officeStocks220??=[];}
function v220Save(next){const old=state.officeStocks220;state.officeStocks220=next;saveState();try{if(JSON.stringify(JSON.parse(cmStorage.getItem(STORAGE_KEY)||'{}').officeStocks220)!==JSON.stringify(next))throw Error();return true;}catch(e){state.officeStocks220=old;alert('Unable to save: browser storage is full or unavailable.');return false;}}
function v220Draw(){const root=document.getElementById('v220Stock');if(!root)return;root.innerHTML='<h3>Resources</h3><div class="v220grid">'+v220Kinds.map(([name,icon],k)=>`<section><h4>${icon} ${name}</h4><form data-kind="${k}"><label>Name<input name="title" required></label>${k===2?'<label>Attach PDF<input name="file" type="file" accept="application/pdf,.pdf"></label>':'<label>Quantity<input name="qty" type="number" min="0" step="1" required></label>'}<button type="submit">Add</button><button type="button" data-cancel hidden>Cancel</button></form><input data-query placeholder="Search"><div data-list></div></section>`).join('')+'</div>';root.querySelectorAll('section').forEach((sec,k)=>{const form=sec.querySelector('form'),q=sec.querySelector('[data-query]'),list=sec.querySelector('[data-list]');let editing=null;function reset(){editing=null;form.reset();form.querySelector('[type=submit]').textContent='Add';form.querySelector('[data-cancel]').hidden=true;}function draw(){list.replaceChildren();for(const r of v220Data().filter(r=>r.kind===k&&r.name.toLowerCase().includes(q.value.toLowerCase()))){const row=document.createElement('div');row.className='v220row';row.innerHTML=`<strong>${esc(r.name)}</strong><small>${k===2?esc(r.fileName):esc(String(r.qty))}</small><div><button data-edit>Edit</button> <button data-delete>Delete</button>${k===2?' <button data-open>Open / Print</button>':''}</div>`;row.querySelector('[data-edit]').onclick=()=>{editing=r.id;form.elements.title.value=r.name;if(k!==2)form.elements.qty.value=r.qty;form.querySelector('[type=submit]').textContent='Save';form.querySelector('[data-cancel]').hidden=false;};row.querySelector('[data-delete]').onclick=()=>{if(confirm('Delete '+r.name+'?')&&v220Save(v220Data().filter(x=>x.id!==r.id))){if(editing===r.id)reset();draw();}};if(k===2)row.querySelector('[data-open]').onclick=()=>v220Open(r);list.append(row);}if(!list.children.length)list.textContent='No records';}q.oninput=draw;form.querySelector('[data-cancel]').onclick=reset;form.onsubmit=async e=>{e.preventDefault();const name=form.elements.title.value.trim();if(!name)return;const prior=v220Data().find(r=>r.id===editing);let r={id:editing||Date.now()+'-'+Math.random(),kind:k,name};if(k===2){const file=form.elements.file.files[0];if(file){if(!/\.pdf$/i.test(file.name)){alert('Select a PDF file');return;}try{r.data=await new Promise((resolve,reject)=>{const fr=new FileReader();fr.onload=()=>resolve(fr.result);fr.onerror=reject;fr.readAsDataURL(file);});r.fileName=file.name;}catch{alert('Cannot read file');return;}}else if(prior){r.data=prior.data;r.fileName=prior.fileName;}else{alert('Attach a PDF file');return;}}else{r.qty=Number(form.elements.qty.value);if(!Number.isInteger(r.qty)||r.qty<0)return;}if(v220Save([...v220Data().filter(x=>x.id!==r.id),r])){reset();draw();}};draw();});}
function v220Open(r){const a=document.createElement('a');a.href=r.data;a.download=r.fileName;a.click();}
const v220PreviousReports=v104Reports;v104Reports=function(){v220PreviousReports();const sel=document.getElementById('r104Type'),prev=sel.onchange;sel.add(new Option('Resources','office220'));sel.onchange=function(){if(sel.value!=='office220')return prev?.call(this);document.getElementById('r104Filters').innerHTML='';const root=document.getElementById('r104Body');return v234Complete(root);const h=['Category','Name','Quantity / File'],rows=[];root.innerHTML=renderSheetActionToolbar('office220')+'<h3>Resources</h3>'+v220Kinds.map(([name],k)=>{const rr=v220Data().filter(r=>r.kind===k);rows.push([name,'',''],...rr.map(r=>[name,r.name,k===2?r.fileName:r.qty]));return `<h4>${esc(name)}</h4>`+bxTable(['Name',k===2?'File':'Quantity'],rr.map(r=>[r.name,k===2?r.fileName:r.qty]));}).join('');bindSheetActionEvents('office220','Resources',h,rows);};};


const v223OriginalDraw=v220Draw;
const v234Css=`.v234sheet{width:100%;max-width:100%;min-width:0;table-layout:fixed;border-collapse:collapse;font-size:12px;color:#173650}.v234sheet th,.v234sheet td{box-sizing:border-box;border:1px solid #cbd5e1;padding:5px 3px;white-space:normal!important;overflow-wrap:anywhere;word-break:normal;vertical-align:top;text-align:left}.v234sheet th{background:#e5eef5}.v234sheet thead tr:first-child th{background:#155e75;color:white;text-align:center}.v234sheet td:nth-child(even),.v234sheet thead tr:nth-child(2) th:nth-child(even){text-align:center}.v234sheet tr{break-inside:avoid}.v234sheet thead{display:table-header-group}@media(max-width:600px){.v234sheet{font-size:10px}.v234sheet th,.v234sheet td{padding:4px 2px}}`;

function v235ResourceFile(title,heads,rows,format){
 const base='Complete_Resources',x=v161xml,ns='http://schemas.openxmlformats.org/',rel=ns+'package/2006/relationships',office=ns+'officeDocument/2006/relationships',ct=ns+'package/2006/content-types',data=[heads.flatMap(h=>[h,'']),...rows];
 if(format==='pdf')return v235ResourcePdf(title,data,base);
 const excel=format==='excel',path=excel?'xl/workbook.xml':'word/document.xml',mime=excel?'spreadsheetml.sheet':'wordprocessingml.document',parts={};
 parts['[Content_Types].xml']=`<Types xmlns="${ct}"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/${path}" ContentType="application/vnd.openxmlformats-officedocument.${mime}.main+xml"/>${excel?'<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>':''}</Types>`;
 parts['_rels/.rels']=`<Relationships xmlns="${rel}"><Relationship Id="rId1" Type="${office}/officeDocument" Target="${path}"/></Relationships>`;
 if(excel){parts[path]=`<workbook xmlns="${ns}spreadsheetml/2006/main" xmlns:r="${office}"><sheets><sheet name="Resources" sheetId="1" r:id="rId1"/></sheets></workbook>`;parts['xl/_rels/workbook.xml.rels']=`<Relationships xmlns="${rel}"><Relationship Id="rId1" Type="${office}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${office}/styles" Target="styles.xml"/></Relationships>`;
 parts['xl/styles.xml']=`<styleSheet xmlns="${ns}spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Arial"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Arial"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF155E75"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border/><border><left style="thin"/><right style="thin"/><top style="thin"/><bottom style="thin"/></border></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf fontId="0" fillId="0" borderId="1" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf><xf fontId="1" fillId="2" borderId="1" xfId="0" applyAlignment="1"><alignment wrapText="1" horizontal="center" vertical="center"/></xf><xf fontId="0" fillId="0" borderId="1" xfId="0" applyAlignment="1"><alignment wrapText="1" horizontal="center" vertical="top"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
 parts['xl/worksheets/sheet1.xml']=`<worksheet xmlns="${ns}spreadsheetml/2006/main"><cols>${[0,1,2,3,4,5].map(i=>`<col min="${i+1}" max="${i+1}" width="${i%2?9:28}" customWidth="1"/>`).join('')}</cols><sheetData>${[[title],...data].map((r,i)=>`<row r="${i+1}" ht="${Math.min(409,Math.max(30,...r.map((v,j)=>15*(1+Math.ceil(String(v??'').length/(j%2?8:24))))))}" customHeight="1">${r.map((v,j)=>`<c r="${'ABCDEF'[j]}${i+1}" s="${i<3?1:j%2?2:0}" ${i>2&&j%2&&v!==''&&Number.isFinite(Number(v))?'t="n"><v>'+Number(v)+'</v>':'t="inlineStr"><is><t xml:space="preserve">'+x(v)+'</t></is>'}</c>`).join('')}</row>`).join('')}</sheetData><mergeCells count="4"><mergeCell ref="A1:F1"/><mergeCell ref="A2:B2"/><mergeCell ref="C2:D2"/><mergeCell ref="E2:F2"/></mergeCells><pageSetup orientation="landscape" paperSize="9" fitToWidth="1" fitToHeight="0"/></worksheet>`;
 }else{const p=(v,center=false)=>`<w:p><w:pPr><w:spacing w:after="0"/>${center?'<w:jc w:val="center"/>':''}</w:pPr><w:r><w:t xml:space="preserve">${x(v)}</w:t></w:r></w:p>`,widths=[3600,1200,3600,1200,3600,1200];parts[path]=`<w:document xmlns:w="${ns}wordprocessingml/2006/main"><w:body>${p(title,true)}<w:tbl><w:tblPr><w:tblW w:w="14400" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblBorders>${['top','left','bottom','right','insideH','insideV'].map(z=>`<w:${z} w:val="single" w:sz="4"/>`).join('')}</w:tblBorders></w:tblPr><w:tblGrid>${widths.map(w=>`<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid>${data.map((r,i)=>`<w:tr><w:trPr>${i<2?'<w:tblHeader/>':''}<w:cantSplit/></w:trPr>${r.map((v,j)=>i===0&&j%2?'':`<w:tc><w:tcPr><w:tcW w:w="${i===0?4800:widths[j]}" w:type="dxa"/>${i===0?'<w:gridSpan w:val="2"/>':''}${i<2?'<w:shd w:fill="DCEAF0"/>':''}</w:tcPr>${p(v,i===0||j%2===1)}</w:tc>`).join('')}</w:tr>`).join('')}</w:tbl><w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:top="720" w:bottom="720" w:left="720" w:right="720"/></w:sectPr></w:body></w:document>`;}
 return new File(v161zip(parts),base+(excel?'.xlsx':'.docx'),{type:'application/vnd.openxmlformats-officedocument.'+mime});
}
function v235ResourcePdf(title,data,base){const enc=new TextEncoder(),pages=[],W=1754,H=1240,widths=[408,136,408,136,408,136];let c,g,y;function wrap(v,w){let out=[],line='';for(const ch of Array.from(String(v??''))){if(ch==='\n'||g.measureText(line+ch).width>w){out.push(line);line='';}if(ch!=='\n')line+=ch;}out.push(line);return out;}function draw(r,header,merged){g.font=(header?'bold ':'')+'22px Arial, sans-serif';const cells=r.map((v,i)=>({v,i,w:merged?544:widths[i]})).filter(a=>!merged||a.i%2===0);const lines=cells.map(a=>wrap(a.v,a.w-16));let max=Math.max(...lines.map(a=>a.length));let start=0;while(start<max){if(y+38>H-40)page();let count=Math.min(max-start,Math.floor((H-40-y-12)/28));if(count<1){page();continue;}let h=count*28+12,x=61;cells.forEach((a,i)=>{g.fillStyle=header?'#155e75':'white';g.fillRect(x,y,a.w,h);g.strokeStyle='#94a3b8';g.strokeRect(x,y,a.w,h);g.fillStyle=header?'white':'#173650';lines[i].slice(start,start+count).forEach((l,j)=>g.fillText(l,x+8,y+26+j*28));x+=a.w;});y+=h;start+=count;}}function page(){if(c)pages.push(c.toDataURL('image/jpeg',.95).split(',')[1]);c=document.createElement('canvas');c.width=W;c.height=H;g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,W,H);g.fillStyle='#173650';g.font='bold 30px Arial';g.fillText(title,61,60);y=85;draw(data[0],true,true);draw(data[1],true,false);}page();for(const r of data.slice(2))draw(r,false,false);pages.push(c.toDataURL('image/jpeg',.95).split(',')[1]);
let parts=[],offset=[0],len=0;const add=v=>{let b=typeof v==='string'?enc.encode(v):v;parts.push(b);len+=b.length;};const obj=(i,v)=>{offset[i]=len;add(i+' 0 obj\n');for(const b of v)add(b);add('\nendobj\n');};add('%PDF-1.4\n');obj(1,['<< /Type /Catalog /Pages 2 0 R >>']);obj(2,['<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>']);pages.forEach((p,i)=>{let n=3+i*3,b=Uint8Array.from(atob(p),v=>v.charCodeAt(0)),s='q 842 0 0 595 0 0 cm /Im0 Do Q';obj(n,[`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /XObject << /Im0 ${n+1} 0 R >> >> /Contents ${n+2} 0 R >>`]);obj(n+1,[`<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${b.length} >>\nstream\n`,b,'\nendstream']);obj(n+2,[`<< /Length ${s.length} >>\nstream\n${s}\nendstream`]);});let start=len;add('xref\n0 '+offset.length+'\n0000000000 65535 f \n'+offset.slice(1).map(v=>String(v).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offset.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF');return new File(parts,base+'.pdf',{type:'application/pdf'});}
function v234Complete(root){const title='Complete Resources',key='resource223--1',groups=[0,1,2].map(k=>v220Data().filter(r=>r.kind===k)),heads=v220Kinds.map(x=>x[0]),headers=heads.flatMap(n=>[n,'']),rows=[['Name','Qty','Name','Qty','Name','Qty']];for(let i=0;i<Math.max(0,...groups.map(g=>g.length));i++)rows.push(groups.flatMap((g,k)=>g[i]?[g[i].name,k===2?1:g[i].qty]:['','']));const table='<table class="v234sheet"><colgroup>'+heads.map(()=>'<col style="width:25%"><col style="width:8.333333%">').join('')+'</colgroup><thead><tr>'+heads.map(n=>'<th colspan="2">'+esc(n)+'</th>').join('')+'</tr><tr>'+rows[0].map(n=>'<th>'+esc(n)+'</th>').join('')+'</tr></thead><tbody>'+rows.slice(1).map(r=>'<tr>'+r.map(v=>'<td>'+esc(String(v??''))+'</td>').join('')+'</tr>').join('')+'</tbody></table>';root.innerHTML='<h3>'+title+'</h3>'+table+renderSheetActionToolbar(key);const bar=root.querySelector('[data-export-key]');bar.onclick=e=>{if(e.target.closest('[data-export-action]')?.dataset.exportAction==='print'){const w=window.open('','_blank');if(!w){alert('Allow pop-ups to print');return;}w.document.write('<!doctype html><html><head><meta charset="utf-8"><style>'+v234Css+'@page{size:A4 landscape;margin:12mm}body{font-family:Arial,sans-serif}h2{text-align:center}</style></head><body><h2>'+title+'</h2>'+table+'</body></html>');w.document.close();w.focus();w.print();return;}const action=e.target.closest('[data-export-action]')?.dataset.exportAction;if(!['download','share'].includes(action))return;const file=v235ResourceFile(title,heads,rows,bar.querySelector('[data-export-format]').value);if(action==='download')return triggerDownloadBlob(file,file.name);(async()=>{try{if(navigator.canShare?.({files:[file]})&&navigator.share){await navigator.share({files:[file],title});return;}}catch(err){if(err.name==='AbortError')return;}triggerDownloadBlob(file,file.name);showToast('File downloaded. Attach it in WhatsApp or email.');})();};}
function v223Report(root,k){if(k===-1)return v234Complete(root);const kinds=k===-1?[0,1,2]:[k],title=k===-1?'Complete Resources':v220Kinds[k][0],headers=['Category','Name','Quantity / File'],rows=[];const key='resource223-'+k;root.innerHTML='<h3>'+esc(title)+'</h3><div class="v233reportstack">'+kinds.map(i=>{const name=v220Kinds[i][0],rr=v220Data().filter(r=>r.kind===i);rows.push(...rr.map(r=>[name,r.name,i===2?r.fileName:r.qty]));return '<section><h4>'+esc(name)+'</h4>'+bxTable(['Name',i===2?'File':'Quantity'],rr.map(r=>[r.name,i===2?r.fileName:r.qty]))+'</section>';}).join('')+'</div>'+renderSheetActionToolbar(key);bindSheetActionEvents(key,title,headers,rows);}
v220Draw=function(){v223OriginalDraw();const root=document.getElementById('v220Stock');if(!root)return;root.classList.add('v223resources');root.querySelectorAll('.v220grid>section').forEach((sec,k)=>{const b=document.createElement('button');b.type='button';b.className='v223view';b.textContent='View Full List';const panel=document.createElement('div');panel.hidden=true;b.onclick=()=>{panel.hidden=!panel.hidden;if(!panel.hidden)v223Report(panel,k);};sec.append(b,panel);});const b=document.createElement('button');b.type='button';b.className='v223all';b.textContent='Complete Resources Report — All Three Lists';const panel=document.createElement('div');panel.hidden=true;b.onclick=()=>{panel.hidden=!panel.hidden;if(!panel.hidden)v223Report(panel,-1);};root.append(b,panel);};

function v230Periods(p){return (Array.isArray(p?.periods)?p.periods:[p?.period]).map(Number).filter(n=>n===1||n===2);}
function v224SetPeriod(n,checked){const p=state.profiles.find(x=>String(x.id)===String(state.profileUi.selectedProfileId));if(p){const a=new Set(v230Periods(p));if(checked)a.add(n);else a.delete(n);p.periods=[...a].sort();p.period=p.periods.length===1?p.periods[0]:null;saveState();}}
function v227AddDays(date,n){const t=Date.parse(date);return Number.isFinite(t)?new Date(t+n*86400000).toISOString().slice(0,10):'';}
function v236Days(issue,ret,g,ext=0){const d=(Date.parse(v113Date(ret))-Date.parse(v113Date(issue)))/86400000;return Number.isFinite(d)?Math.max(0,d-(g==='G2'?70:40)-Number(ext||0)):0;}
function v236Category(total,p,bad){const n=total/p,band=n>100000?'C1':n>80000?'C2':n>60000?'C3':n>40000?'C4':n>35000?'C5':'UN';return band+(bad?'X':'');}
function v224Class(b){if(v101Type(b)!=='Field')return [];const f=b.categoryFacts||{};return [1,2].flatMap(p=>{const lines=(b.lines||[]).filter(l=>l.group==='G'+p);if(!lines.length)return [];const total=lines.reduce((n,l)=>n+Number(l.amount||0),0),reasons=[];if(Number(b.currentDebt)>0)reasons.push('Current bill debt');if(f.zero?.[p-1])reasons.push('Allowance Waived');if(Number(f.remaining)>0)reasons.push('Full Books Not Returned');for(const l of lines){const d=v236Days(l.before?.issueDate,b.date,l.group,b.extension);if(d>0)reasons.push('Overdue Book Return: '+l.number+'; '+d+' days; Issue Date: '+l.before?.issueDate+'; Extension: '+(b.extension||0));}const fail=reasons.length>0;return [{period:p,lines,total,cat:v236Category(total,p,fail),reason:reasons.join('; ')||'Eligible',fail}];});}
function v236ClassRows(){const out=[],chains=new Map();for(const b of (state.bills||[])){for(const x of v224Class(b)){const key=b.profileId+'|'+x.period;const prior=chains.get(key);const ids=new Set(x.lines.map(l=>String(l.bookId)));const linked=prior&&prior.remaining.some(id=>ids.has(String(id)));if(linked&&!x.fail){prior.total+=x.total;prior.cat=v236Category(prior.total,x.period,false);prior.reason='Eligible; combined bills '+prior.b.billNo+' / '+b.billNo;prior.remaining=prior.remaining.filter(id=>!ids.has(String(id)));continue;}const row={b,...x,remaining:(b.categoryFacts?.remainingBookIds||[]).slice()};out.push(row);if(!x.fail)chains.set(key,row);}}return out;}
function v226Overdue(books,profiles,asOf){const out=[];for(const b of books||[]){if(String(b.status).toLowerCase()!=='issued'||!b.issuedTo)continue;const p=profiles.find(x=>String(x.id)===String(b.issuedTo)),ps=v230Periods(p),period=ps.length===1?ps[0]:Number(String(b.group||'').replace('G',''));if(!ps.includes(period))continue;const date=v113Date(b.issueDate),days=(Date.parse(asOf)-Date.parse(date))/86400000,limit=period===1?40:70;if(!Number.isFinite(days)||days<=limit)continue;const number=b.number??b.bookNo??b.bookNumber??b.id;out.push({profileId:p.id,name:p.name,period,date,days,limit,number,reason:'Outstanding Overdue Book Return: '+number+' ('+(days-limit)+' days overdue)'});}return out;}
function v224Filters(root,category,period){const cats=['C1','C2','C3','C4','C5','UN','CX'];root.innerHTML=`<div class="v224head">${category?'Category Performance & Ranking':'Period '+period+' Attend'}</div><div class="v224filters"><label>Profile<input data-q placeholder="Search profile"></label><label>From Date<input data-from type="date"></label><label>To Date<input data-to type="date" value="${v94Date()}"></label><button data-all>All</button>${!category?'<label>Attendance<select data-attendance><option value="last">Last Attendance</option><option value="history">All Attendance Dates</option></select></label>':''}${category?`<div>${cats.map(c=>`<label><input type="checkbox" data-cat="${c}" checked> ${c}</label>`).join(' ')}</div><label>View<select data-mode><option value="bill">Bill details</option><option value="rank">Most frequent</option><option value="least">Least frequent</option></select></label>`:''}</div><div data-out></div>`;const $=x=>root.querySelector(x);function draw(){const q=$('[data-q]').value.toLowerCase(),from=$('[data-from]').value,to=$('[data-to]').value,ok=b=>{const d=v113Date(b.date);return (!from||d>=from)&&(!to||d<=to);};let rows=[],h,title;if(category){const chosen=[...root.querySelectorAll('[data-cat]:checked')].map(x=>x.dataset.cat), data=v236ClassRows().filter(x=>ok(x.b)&&String(x.b.profileName).toLowerCase().includes(q)).filter(x=>chosen.includes(x.cat));title='Category Report';h=['Profile','Period','Bill Date','Bill No','Amount','Category','Reason','Note'];rows=data.map(x=>[x.b.profileName,x.period,x.b.date,x.b.billNo,x.total,x.cat,x.reason,x.b.note||'']);if($('[data-mode]').value==='bill')rows.sort((a,b)=>String(a[0]).localeCompare(String(b[0]))||String(b[2]).localeCompare(String(a[2])));if($('[data-mode]').value!=='bill'){const m=new Map();for(const x of data){const key=x.b.profileId+'|'+x.period+'|'+x.cat;const a=m.get(key)||[x.b.profileName,x.cat,0,[],x.period];a[2]++;a[3].push(x.b.billNo+' / '+x.b.date+' / '+x.total+' / '+x.reason+' / '+(x.b.note||''));m.set(key,a);}rows=[...m.values()].sort((a,b)=>($('[data-mode]').value==='least'?1:-1)*(a[2]-b[2])).map(a=>[a[0],a[4],a[1],a[2],a[3].join('; ')]);h=['Profile','Period','Category','Frequency','Bill details'];}}else{title='Period '+period+' Attend';const history=!!from||$('[data-to]').value!==v94Date()||$('[data-attendance]').value==='history';h=['Profile Name','Last Attendance','Pending Attendance'];rows=state.profiles.filter(p=>v230Periods(p).includes(period)&&String(p.name).toLowerCase().includes(q)).flatMap(p=>{const all=(state.bills||[]).filter(b=>v101Type(b)==='Field'&&String(b.profileId)===String(p.id)&&(b.lines||[]).some(l=>l.group==='G'+period)).sort((a,b)=>v113Date(a.date).localeCompare(v113Date(b.date)));const cycles=[];for(const b of all){const ids=new Set((b.lines||[]).filter(l=>l.group==='G'+period).map(l=>String(l.bookId)));let c=cycles.slice().reverse().find(x=>x.remaining.some(id=>ids.has(id)));if(!c){c={first:b,pending:[],remaining:[]};cycles.push(c);}else c.pending.push(b);c.remaining=(b.categoryFacts?.remainingBookIds||[]).map(String);}const fmt=b=>b.date+' — Bill '+b.billNo;const visible=cycles.filter(c=>[c.first,...c.pending].some(ok));const selected=history?visible:visible.slice(-1);return selected.length?selected.map(c=>[p.name,ok(c.first)?fmt(c.first):'—',c.pending.filter(ok).map(fmt).join(' | ')||'—']):[[p.name,'Not Attended','—']];});}v85RenderReport($('[data-out]'),title,h,rows);if(!category)$('[data-out]').querySelectorAll('tbody tr').forEach(tr=>{const td=tr.lastElementChild;if(td&&td.textContent.trim()!=='—'){td.style.setProperty('color','#b91c1c','important');td.style.fontWeight='600';}});if(category){const info=document.createElement('p');info.textContent='Category uses saved active Field Bills; pending returns within period can update the original category.';$('[data-out]').prepend(info);}}root.querySelectorAll('input,select').forEach(x=>x.onchange=draw);$('[data-q]').oninput=draw;$('[data-all]').onclick=()=>{$('[data-q]').value='';if(!category){$('[data-from]').value='';$('[data-to]').value=v94Date();}if($('[data-attendance]'))$('[data-attendance]').value='last';if(!category)root.querySelectorAll('[data-cat]').forEach(x=>x.checked=true);draw();};draw();}
v113Category=function(){v224Filters(document.getElementById('v113Category'),true);};
const v224ReportsOld=v104Reports;v104Reports=function(){v224ReportsOld();const sel=document.getElementById('r104Type'),old=sel.onchange;for(const n of [1,2])sel.add(new Option('Period '+(n===1?'One':'Two'),'period224'+n));sel.add(new Option('Category','category224'));sel.onchange=function(){if(sel.value.startsWith('period224')||sel.value==='category224'){document.getElementById('r104Filters').innerHTML='';v224Filters(document.getElementById('r104Body'),sel.value==='category224',Number(sel.value.slice(-1)));}else old?.call(sel);};};
const v255BaseFilters=v224Filters;
v224Filters=function(root,category,period){
 v255BaseFilters(root,category,period);
 if(!category)return;
 const old=root.querySelector('[data-cat="CX"]');
 if(!old)return;
 const label=old.closest('label');
 for(const cat of ['C1X','C2X','C3X','C4X','C5X','UNX']){
  const choice=document.createElement('label'),input=document.createElement('input');
  input.type='checkbox';input.dataset.cat=cat;input.checked=true;
  input.onchange=()=>root.querySelector('[data-from]').dispatchEvent(new Event('change'));
  choice.append(input,document.createTextNode(' '+cat+' '));label.before(choice);
 }
 label.remove();
 root.querySelector('[data-from]').dispatchEvent(new Event('change'));
};
renderTabs();
renderView();
