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
