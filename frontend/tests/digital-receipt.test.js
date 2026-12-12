import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createContext,runInContext} from 'node:vm';

test('Digital Receipt picks the next unused leaf for each book independently', () => {
  const context={v244Books(){},v243Receipts(){}};
  createContext(context);
  runInContext(readFileSync(new URL('../public/js/original-29.js',import.meta.url),'utf8'),context);
  const first={id:'B1',pid:'P1',no:7,first:101,last:103},other={id:'B2',pid:'P1',no:8,first:101,last:103};
  const receipts=[{bookId:'B1',leaf:101},{bookId:'B2',leaf:101},{bookId:'B1',leaf:102}];
  assert.equal(context.v256NextLeaf(first,receipts),103);
  assert.equal(context.v256NextLeaf(other,receipts),102);
  receipts.push({bookId:'B1',leaf:103});
  assert.equal(context.v256NextLeaf(first,receipts),null);
});

test('multiple Purpose allocations are independent and cannot exceed the receipt',()=>{
  const context={v244Books(){},v243Receipts(){},v246Words:()=> 'one thousand rupees only'};
  createContext(context);
  for(const file of ['original-29.js','original-31.js'])runInContext(readFileSync(new URL('../public/js/'+file,import.meta.url),'utf8'),context);
  const row=(id,raw)=>({querySelector:selector=>({value:selector==='[data-purpose-id]'?id:raw})});
  const entry=rows=>({querySelectorAll:()=>rows});
  assert.equal(context.v260Words(1000),'One Thousand Only');
  assert.equal(context.v260Allocations(entry([row('A','')]),1000).used,1000);
  assert.equal(context.v260Allocations(entry([row('A','300')]),1000).used,300);
  assert.equal(context.v260Allocations(entry([row('A','500'),row('B','300')]),1000).used,800);
  assert.throws(()=>context.v260Allocations(entry([row('A',''),row('B','300')]),1000));
  assert.throws(()=>context.v260Allocations(entry([row('A','800'),row('B','300')]),1000));
  assert.throws(()=>context.v260Allocations(entry([row('A','500'),row('A','300')]),1000));
});

test('receipt model position edits reuse the original image without altering old versions',()=>{
  const models=[{id:'first',image:'data:image/png;base64,dGVzdA=='},{id:'second',image:'',imageFrom:'first'}];
  const context={v244Books(){},v243Receipts(){},v244DB:()=>({models})};
  createContext(context);
  for(const file of ['original-29.js','original-31.js','original-32.js'])runInContext(readFileSync(new URL('../public/js/'+file,import.meta.url),'utf8'),context);
  assert.equal(context.v261Image(models[1]),models[0].image);
  assert.equal(context.v261Image(models[0]),models[0].image);
});
