import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const source = readFileSync(new URL('../public/js/storage.js', import.meta.url), 'utf8');

function setup(handler) {
  const requests = [], elements = {cmSaveStatus:{textContent:''}};
  const context = {
    CM_API:'https://example.test', CM_TOKEN_KEY:'token',
    sessionStorage:{getItem:()=> 'valid-token', removeItem:()=>{}},
    location:{replace:()=>{}},
    document:{
      body:{append:element => {elements[element.id] = element;}},
      getElementById:id => elements[id] || null,
      createElement:() => ({style:{}}), addEventListener:()=>{}
    },
    window:{addEventListener:()=>{}},
    setTimeout, clearTimeout, Error,
    fetch:async (url, options) => {
      const request = {url, options};
      requests.push(request);
      return handler(request);
    }
  };
  runInNewContext(source + '\nglobalThis.storage = cmStorage;', context);
  return {storage:context.storage, requests, elements};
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
  assert.throws(() => storage.setItem('main', 'more'), /Storage unavailable/);
});
