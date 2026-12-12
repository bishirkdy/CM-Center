/* Compatibility adapter: keep the original synchronous getItem/setItem interface,
   but load before starting the app and persist writes without blocking the browser. */
const cmStorage = (() => {
  let version = 0, values = {}, blocked = false, active = false, timer = null;
  const pending = [], waiters = [];
  const token = sessionStorage.getItem(CM_TOKEN_KEY);
  const mainKey = 'CM_MEMORIAL_CENTRE_MADAVOOR_V165_PROFILE_PEOPLE_ONLY';
  const uiKeys = new Set(['activeTab','overviewRibbonOpen','issueBookOwner','issueBoxOwner','issueDraftBooks','issueDraftBoxes']);
  const draftKey = 'cm-v252-ui-draft';
  const project = value => Object.fromEntries(Object.entries(value).filter(([key]) => !key.endsWith('Ui') && !uiKeys.has(key)));
  const sameBusiness = (a, b) => {
    try { return JSON.stringify(project(JSON.parse(a))) === JSON.stringify(project(JSON.parse(b))); }
    catch { return false; }
  };
  // Until a feature has its own scoped API, only administrators may write the
  // shared snapshot. Other roles keep their view state locally in this tab.
  const canWrite = () => typeof window.cmCan !== 'function' || window.cmCan('admin');
  if (!token) { blocked = true; location.replace('/login.html'); }

  function status(message) {
    const el = document.getElementById('cmSaveStatus');
    if (el) el.textContent = message;
  }
  function fail(message) {
    if (blocked && document.getElementById('cmStorageError')) return;
    blocked = true;
    clearTimeout(timer);
    status('Save failed');
    const show = () => {
      if (document.getElementById('cmStorageError')) return;
      const el = document.createElement('div');
      el.id = 'cmStorageError';
      el.style.cssText = 'position:fixed;bottom:0;left:0;right:0;z-index:2147483647;background:white;border-top:3px solid #991b1b;box-shadow:0 0 24px #0004;padding:18px;max-height:45vh;overflow:auto;font:16px Arial;color:#991b1b';
      const text = document.createElement('p');
      text.textContent = message + (values[mainKey]
        ? ' Your unsaved data is still in this browser. Download a private copy before reloading; do not upload it over newer database changes.'
        : ' Check the connection before reloading.');
      el.append(text);
      if (values[mainKey]) {
        const download = document.createElement('button');
        download.type = 'button';
        download.textContent = 'Download unsaved data';
        download.onclick = () => {
          const blob = new Blob([values[mainKey]], {type:'application/json'});
          const link = document.createElement('a');
          link.href = URL.createObjectURL(blob);
          link.download = 'cm-centre-unsaved-' + new Date().toISOString().replace(/[:.]/g, '-') + '.json';
          link.click();
          setTimeout(() => URL.revokeObjectURL(link.href), 60000);
        };
        el.append(download);
      }
      const reload = document.createElement('button');
      reload.type = 'button';
      reload.textContent = 'Reload latest saved data';
      reload.style.marginLeft = '12px';
      reload.onclick = () => { if (confirm('Any unsaved edits in this tab will be lost. Continue?')) location.reload(); };
      el.append(reload);
      document.body.append(el);
    };
    if (document.body) show(); else document.addEventListener('DOMContentLoaded', show, {once:true});
    for (const {reject} of waiters.splice(0)) reject(new Error(message));
    throw new Error(message);
  }
  async function request(method, payload) {
    if (!CM_API) throw new Error('Configure the deployed backend URL in js/config.js.');
    const response = await fetch(CM_API + '/api/state', {
      method,
      headers: {
        Authorization: 'Bearer ' + token,
        'X-CM-Client': 'v252',
        ...(payload ? {'Content-Type': 'application/json'} : {})
      },
      ...(payload ? {body: JSON.stringify(payload)} : {})
    });
    if (response.status === 401) {
      sessionStorage.removeItem(CM_TOKEN_KEY);
      throw new Error('Session expired. Sign in again after recovering any unsaved changes.');
    }
    if (response.status === 409) throw new Error('Another session saved changes. Your stale write was rejected.');
    if (!response.ok) throw new Error('Database operation failed (' + response.status + ').');
    return response.json();
  }
  function settle() {
    if (active || pending.length) return;
    status('Saved');
    for (const {resolve} of waiters.splice(0)) resolve();
  }
  async function drain() {
    if (active || blocked || !pending.length) return;
    clearTimeout(timer);
    active = true;
    while (pending.length && !blocked) {
      const item = pending[0];
      try {
        const result = await request('PUT', {version, key:item.key, value:item.value, operation:item.operation});
        version = result.version;
        pending.shift();
      } catch (error) {
        try { fail(error.message || 'Cannot contact the database server.'); } catch (_) {}
      }
    }
    active = false;
    settle();
  }
  const ready = (async () => {
    if (blocked) throw new Error('Sign in required');
    try {
      const result = await request('GET');
      version = result.version;
      values = result.values;
      // View settings and unfinished form drafts belong to this tab; never let
      // another session's navigation overwrite the shared business snapshot.
      try {
        const local = JSON.parse(sessionStorage.getItem(draftKey) || '{}');
        if (values[mainKey] && local && typeof local === 'object' && !Array.isArray(local)) {
          const state = JSON.parse(values[mainKey]);
          for (const [key, value] of Object.entries(local)) if (key.endsWith('Ui') || uiKeys.has(key)) state[key] = value;
          values[mainKey] = JSON.stringify(state);
        }
      } catch { /* Invalid local draft must not prevent loading the database. */ }
    } catch (error) { fail(error.message || 'Cannot contact the database server.'); }
  })();
  window.addEventListener('beforeunload', event => {
    if (active || pending.length) { event.preventDefault(); event.returnValue = ''; }
  });
  return {
    ready,
    getItem(key) { if (blocked) throw new Error('Storage unavailable'); return values[key] ?? null; },
    // Initialization can normalize legacy data in memory without writing it.
    setBaseline(key, value) { if (blocked) throw new Error('Storage unavailable'); values[key] = String(value); },
    setItem(key, value, operation = 'state-save') {
      if (blocked) throw new Error('Storage unavailable');
      value = String(value);
      if (values[key] === value) return;
      if (key === mainKey) {
        try {
          const data = JSON.parse(value);
          sessionStorage.setItem(draftKey, JSON.stringify(Object.fromEntries(Object.entries(data).filter(([field]) => field.endsWith('Ui') || uiKeys.has(field)))));
        } catch { /* Session storage limits must not prevent business saves. */ }
        if (values[key] && sameBusiness(values[key], value)) { values[key] = value; return; }
      }
      values[key] = value;
      if (!canWrite()) { status('Read-only role'); return; }
      if (operation === 'state-save') {
        const frames = [...(new Error().stack || '').matchAll(/original-(\d+)\.js:(\d+)/g)];
        if (frames.length > 1) operation = 'original-' + frames[1][1] + '-' + frames[1][2];
      }
      // Only coalesce an unsent write to the same key. Backup and reset writes
      // remain ordered; a write already in flight cannot be replaced.
      const last = pending[pending.length - 1];
      if (last && last.key === key && (!active || pending.length > 1)) {last.value = value;last.operation = operation;}
      else pending.push({key, value, operation});
      status('Saving changes…');
      if (!active) { clearTimeout(timer); timer = setTimeout(drain, 300); }
    },
    flush() {
      if (blocked) return Promise.reject(new Error('Storage unavailable'));
      if (!active && !pending.length) return Promise.resolve();
      clearTimeout(timer);
      const promise = new Promise((resolve, reject) => waiters.push({resolve, reject}));
      if (!active) void drain();
      return promise;
    },
    async refresh() {
      await this.flush();
      const result = await request('GET');
      version = result.version;
      values = result.values;
      return result;
    }
  };
})();
