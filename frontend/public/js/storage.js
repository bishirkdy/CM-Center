/* Compatibility adapter: original V252 storage calls are persisted to MongoDB. */
const cmStorage = (() => {
  let version = 0, values = {}, blocked = false;
  const token = sessionStorage.getItem(CM_TOKEN_KEY);
  if(!token){blocked=true;location.replace('/login.html');}
  const fail = message => {
    blocked = true;
    const show = () => {
      const el = document.createElement('div');
      el.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:white;padding:32px;font:18px Arial;color:#991b1b';
      el.textContent = message + ' Reload the page after resolving the problem. Unsaved changes have not been committed.';
      document.body.append(el);
    };
    if(document.body) show(); else document.addEventListener('DOMContentLoaded',show,{once:true});
    throw new Error(message);
  };
  function request(method, payload) {
    if(blocked) throw new Error('Storage unavailable');
    if(!CM_API)return fail('Configure the deployed backend URL in js/config.js.');
    const xhr = new XMLHttpRequest();
    try {
      xhr.open(method,CM_API+'/api/state',false);
      xhr.setRequestHeader('Authorization','Bearer '+token);
      xhr.setRequestHeader('X-CM-Client','v252');
      if(payload) xhr.setRequestHeader('Content-Type','application/json');
      xhr.send(payload ? JSON.stringify(payload) : null);
    } catch { return fail('Cannot contact the database server.'); }
    if(xhr.status===401){sessionStorage.removeItem(CM_TOKEN_KEY);location.replace('/login.html');return fail('Session expired.');}
    if(xhr.status!==200) return fail(xhr.status===409?'Another session saved changes. Your stale write was rejected.':'Database operation failed ('+xhr.status+').');
    return JSON.parse(xhr.responseText);
  }
  try { const result=request('GET'); version=result.version; values=result.values; } catch {}
  return {
    getItem(key){if(blocked)throw new Error('Storage unavailable');return values[key]??null;},
    setItem(key,value){if(blocked)throw new Error('Storage unavailable');value=String(value);if(values[key]===value)return;const result=request('PUT',{version,key,value});version=result.version;values[key]=value;}
  };
})();
