import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const source = readFileSync(new URL('../public/js/app-loader.js', import.meta.url), 'utf8');

test('waits for database load and requests the original scripts in order without a download waterfall', async () => {
  let ready;
  const root = {textContent:''}, scripts = [];
  const context = {
    cmStorage:{ready:new Promise(resolve => {ready = resolve;})},
    cmAuth:{ready:Promise.resolve()},
    document:{
      getElementById:() => root,
      createElement:() => ({}),
      body:{append:script => {
        scripts.push(script);
        queueMicrotask(() => script.onload?.());
      }}
    }
  };
  runInNewContext(source, context);
  assert.equal(root.textContent, 'Loading saved data…');
  assert.equal(scripts.length, 0);
  ready();
  await new Promise(resolve => setTimeout(resolve, 0));
    assert.deepEqual(scripts.slice(0, 30).map(s => s.src),
    Array.from({length:30}, (_, i) => '/js/original-' + String(i + 1).padStart(2, '0') + '.js'));
    assert.ok(scripts.slice(0, 30).every(s => s.async === false));
    assert.equal(scripts[30].src, '/js/session.js');
});
