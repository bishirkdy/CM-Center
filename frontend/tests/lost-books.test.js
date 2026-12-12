import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

function loadLostBooks(state) {
  const context = {
    console,
    CM_API: 'http://localhost',
    CM_TOKEN_KEY: 'test-token',
    state,
    sessionStorage: {getItem: () => '', removeItem: () => {}},
    bwRows: () => [],
    bindBooksWindow: () => {},
    bindBillTab: () => {},
    v104Reports: () => {},
    renderSheetActionToolbar: () => '',
    bindSheetActionEvents: () => {},
    showToast: () => {},
    esc: value => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'),
    document: {},
    setTimeout,
    clearTimeout,
    URL: {createObjectURL: () => '', revokeObjectURL: () => {}},
    navigator: {},
    File: class {}
  };
  context.window = context;
  vm.createContext(context);
  vm.runInContext(readFileSync(new URL('../public/js/original-33.js', import.meta.url), 'utf8'), context);
  return context;
}

test('Lost Book helpers keep reason, department, amount and the same document pin', () => {
  const bill = {
    billNo: '104',
    date: '12/06/2026',
    profileName: 'Profile One',
    billType: 'Field',
    lines: [{
      status: 'Lost',
      type: 'Donation',
      serial: 'S1',
      number: '101',
      leaves: [10, 11],
      amount: 250,
      lostReason: 'Water damage',
      lostDocument: {id: 'doc-1', name: 'permission.pdf'}
    }]
  };
  const context = loadLostBooks({bills: [bill], archivedBills: [], profiles: []});
  const history = context.v263LostHistoryHtml(bill);
  assert.match(history, /Water damage/);
  assert.match(history, /permission\.pdf/);
  assert.match(history, /data-v263-doc="doc-1"/);

  const list = context.v263LostBooksHtml();
  assert.match(list, /1 Lost Book/);
  assert.match(list, /Field Executive/);
  assert.equal(context.v263LostEntries()[0].document.id, 'doc-1');
  assert.equal(context.v263LostEntries()[0].reason, 'Water damage');

  const pin = context.v263DocPin({id: 'doc-1', name: 'permission.pdf'});
  assert.match(pin, /data-v263-doc="doc-1"/);
  assert.match(pin, /Open permission\.pdf/);
  assert.match(context.v263DocPin(null), /is-empty/);
});
