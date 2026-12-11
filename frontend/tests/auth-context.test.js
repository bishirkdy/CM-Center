import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const source = readFileSync(new URL('../public/js/auth-context.js', import.meta.url), 'utf8');

function setup(fetchImpl, token = 'valid-token') {
  const storage = new Map([['token', token]]);
  const context = {
    CM_API:'https://example.test', CM_TOKEN_KEY:'token',
    sessionStorage:{
      getItem:key => storage.get(key) ?? null,
      setItem:(key, value) => storage.set(key, String(value)),
      removeItem:key => storage.delete(key)
    },
    location:{replaced:null, replace(path){this.replaced = path;}},
    fetch:fetchImpl, setTimeout, clearTimeout,
    window:{}
  };
  runInNewContext(source + '\nglobalThis.api = {cmAuth, cmRole, cmCan, cmIsAdmin, cmProfileId};', context);
  return {context, storage, api:context.api};
}

test('loads the signed-in role and exposes permission helpers', async () => {
  const {context, storage, api} = setup(async () => ({
    ok:true, status:200, json:async () => ({username:'office1', role:'office', profileId:'P_1'})
  }));
  await api.cmAuth.ready;
  assert.equal(api.cmRole(), 'office');
  assert.equal(api.cmProfileId(), 'P_1');
  assert.equal(api.cmIsAdmin(), false);
  assert.equal(api.cmCan('office'), true);
  assert.equal(api.cmCan('cashier'), false);
  assert.equal(storage.get('cm-v252-role'), 'office');
  assert.equal(storage.get('cm-v252-profile'), 'P_1');
  assert.equal(context.location.replaced, null);
});

test('an expired session clears the token and returns to login', async () => {
  const {context, storage, api} = setup(async () => ({ok:false, status:401, json:async () => ({})}));
  await api.cmAuth.ready;
  assert.equal(storage.has('token'), false);
  assert.equal(context.location.replaced, '/login.html');
});

test('a legacy session without a role is forced to sign in again', async () => {
  const {context, storage, api} = setup(async () => ({
    ok:true, status:200, json:async () => ({username:'admin'})
  }));
  await api.cmAuth.ready;
  assert.equal(storage.has('token'), false);
  assert.equal(context.location.replaced, '/login.html');
});
