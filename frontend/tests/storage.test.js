import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const source = readFileSync(new URL('../public/js/storage.js', import.meta.url), 'utf8');

function setup(handler, tabStore = new Map()) {
  const requests = [], downloads = [], elements = {cmSaveStatus:{textContent:''}};
  const context = {
    CM_API:'https://example.test', CM_TOKEN_KEY:'token',
    sessionStorage:{
      getItem:key=>key==='token'?'valid-token':tabStore.get(key)??null,
      setItem:(key,value)=>tabStore.set(key,value),
      removeItem:key=>tabStore.delete(key)
    },
    location:{replace:()=>{}},
    document:{
      body:{append:element => {elements[element.id] = element;}},
      getElementById:id => elements[id] || null,
      createElement:tag => ({style:{}, children:[], append(...nodes){this.children.push(...nodes);},
        ...(tag==='a'?{click(){downloads.push(this.download);}}:{})}), addEventListener:()=>{}
    },
    window:{addEventListener:()=>{}},
    setTimeout:(fn,ms)=>ms===60000?0:setTimeout(fn,ms), clearTimeout, Error, Blob,
    URL:{createObjectURL:()=> 'blob:recovery', revokeObjectURL:()=>{}},
    fetch:async (url, options) => {
      const request = {url, options};
      requests.push(request);
      return handler(request);
    }
  };
  runInNewContext(source + '\nglobalThis.storage = cmStorage;', context);
  return {storage:context.storage, requests, elements, downloads, context};
}

const ok = data => ({ok:true, status:200, json:async () => data});

test('loads remote state before exposing it; backup is committed before the reset', async () => {
  let resolveLoad;
  let version = 0;
  const {storage, requests} = setup(({options}) => {
    if (options.method === 'GET') return new Promise(resolve => {resolveLoad = resolve;});
    const body = JSON.parse(options.body);
    assert.equal(body.version, version);
    version++;
    return ok({version});
  });
  assert.equal(requests.length, 1);
  resolveLoad(ok({version:0, values:{main:'existing'}}));
  await storage.ready;
  assert.equal(storage.getItem('main'), 'existing');
  storage.setItem('backup', 'original');
  storage.setItem('main', 'reset');
  await storage.flush();
  assert.deepEqual(requests.slice(1).map(r => JSON.parse(r.options.body).key), ['backup','main']);
  assert.equal(version, 2);
});

test('coalesces unsent snapshots and does not block changes on a slow write', async () => {
  let release;
  const {storage, requests} = setup(({options}) => options.method === 'GET'
    ? ok({version:0, values:{}})
    : new Promise(resolve => {release = () => resolve(ok({version:1}));}));
  await storage.ready;
  storage.setItem('main', 'first');
  storage.setItem('main', 'latest');
  assert.equal(storage.getItem('main'), 'latest');
  const saving = storage.flush();
  assert.equal(JSON.parse(requests[1].options.body).value, 'latest');
  storage.setItem('main', 'while-saving');
  release();
  // The next request must use the new version and preserve the later edit.
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.equal(JSON.parse(requests[2].options.body).version, 1);
  release();
  await saving;
});

test('conflicts reject flushes and stop later writes', async () => {
  const {storage, requests, elements} = setup(({options}) => options.method === 'GET'
    ? ok({version:4, values:{}})
    : {ok:false, status:409});
  await storage.ready;
  storage.setItem('backup', 'value');
  storage.setItem('main', 'value');
  await assert.rejects(storage.flush(), /Another session/);
  assert.equal(requests.length, 2);
  assert.equal(elements.cmSaveStatus.textContent, 'Save failed');
  assert.equal(elements.cmStorageError.id, 'cmStorageError');
  assert.throws(() => storage.setItem('main', 'more'), /Storage unavailable/);
});

test('a rejected business edit remains downloadable instead of hiding the app', async () => {
  const key = 'CM_MEMORIAL_CENTRE_MADAVOOR_V165_PROFILE_PEOPLE_ONLY';
  const {storage, elements, downloads} = setup(({options}) => options.method === 'GET'
    ? ok({version:1, values:{[key]:'{"profiles":[]}'}})
    : {ok:false, status:409});
  await storage.ready;
  storage.setItem(key, '{"profiles":[{"id":"not-saved"}]}');
  await assert.rejects(storage.flush(), /Another session/);
  assert.equal(elements.cmStorageError.style.cssText.includes('bottom:0'), true);
  const button = elements.cmStorageError.children.find(child => child.textContent === 'Download unsaved data');
  assert.ok(button);
  button.onclick();
  assert.match(downloads[0], /^cm-centre-unsaved-/);
});

test('opening and navigating in two sessions creates no business write', async () => {
  const key = 'CM_MEMORIAL_CENTRE_MADAVOOR_V165_PROFILE_PEOPLE_ONLY';
  let version = 3;
  const calls = [];
  const handler = ({options}) => {
    calls.push(options.method);
    if (options.method === 'GET') return ok({version, values:{[key]:JSON.stringify({profiles:[],activeTab:'Overview',profileUi:{searchQuery:''}})}});
    version++;
    return ok({version});
  };
  const one = setup(handler), two = setup(handler);
  await Promise.all([one.storage.ready, two.storage.ready]);
  for (const client of [one.storage, two.storage]) {
    client.setBaseline(key, JSON.stringify({profiles:[],activeTab:'Overview',profileUi:{searchQuery:''}}));
    client.setItem(key, JSON.stringify({profiles:[],activeTab:'Reports',profileUi:{searchQuery:'abc'}}), 'navigation');
    await client.flush();
  }
  assert.deepEqual(calls, ['GET','GET']);
  assert.equal(version, 3);
  one.storage.setItem(key, JSON.stringify({profiles:[{id:'1'}],activeTab:'Reports'}));
  await one.storage.flush();
  assert.equal(version, 4);
});

test('fresh state is initialized in memory without an automatic write', async () => {
  const key = 'CM_MEMORIAL_CENTRE_MADAVOOR_V165_PROFILE_PEOPLE_ONLY';
  const {storage, requests} = setup(() => ok({version:0, values:{}}));
  await storage.ready;
  storage.setBaseline(key, '{"profiles":[],"activeTab":"Overview"}');
  storage.setItem(key, '{"profiles":[],"activeTab":"Book"}', 'navigation');
  await storage.flush();
  assert.equal(requests.length, 1);
});

test('non-admin roles keep view changes local and never write the shared snapshot', async () => {
  const key = 'CM_MEMORIAL_CENTRE_MADAVOOR_V165_PROFILE_PEOPLE_ONLY';
  const {storage, requests, elements, context} = setup(() => ok({version:4,values:{[key]:JSON.stringify({profiles:[],activeTab:'Overview'})}}));
  await storage.ready;
  context.window.cmCan = () => false;
  storage.setBaseline(key, storage.getItem(key));
  storage.setItem(key, JSON.stringify({profiles:[{id:'1'}],activeTab:'Reports'}), 'state-save');
  await storage.flush();
  assert.equal(requests.length, 1);
  assert.equal(elements.cmSaveStatus.textContent, 'Read-only role');
  assert.equal(JSON.parse(storage.getItem(key)).activeTab, 'Reports');
});

test('view settings and unfinished drafts survive a refresh in the same tab without an API write', async () => {
  const key = 'CM_MEMORIAL_CENTRE_MADAVOOR_V165_PROFILE_PEOPLE_ONLY';
  const tabStore = new Map(), calls = [];
  const handler = ({options}) => {
    calls.push(options.method);
    return ok({version:2,values:{[key]:JSON.stringify({profiles:[],activeTab:'Overview',profileUi:{draftsByProfile:{}}})}});
  };
  const first = setup(handler, tabStore);
  await first.storage.ready;
  first.storage.setBaseline(key, first.storage.getItem(key));
  first.storage.setItem(key, JSON.stringify({profiles:[],activeTab:'Profile',profileUi:{draftsByProfile:{'p1':{personal:{name:'Draft'}}}}}));
  await first.storage.flush();
  const refreshed = setup(handler, tabStore);
  await refreshed.storage.ready;
  const restored = JSON.parse(refreshed.storage.getItem(key));
  assert.equal(restored.activeTab, 'Profile');
  assert.equal(restored.profileUi.draftsByProfile.p1.personal.name, 'Draft');
  assert.deepEqual(calls, ['GET','GET']);
});
