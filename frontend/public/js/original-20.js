
function v231Switch(btn,key){const root=btn.closest('.v231collection');root.querySelectorAll('.v231tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));root.querySelectorAll('[data-v231-panel]').forEach(p=>p.hidden=p.dataset.v231Panel!==key);}
