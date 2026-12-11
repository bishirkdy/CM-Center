import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createContext,runInContext} from 'node:vm';

const KEY = 'CM_MEMORIAL_CENTRE_MADAVOOR_V165_PROFILE_PEOPLE_ONLY';

function loadApp(seed) {
  const noop = () => {};
  const any = new Proxy(function () {}, {
    get: (target, prop) => (prop === 'ready' ? Promise.resolve() : any),
    apply: () => any
  });
  const document = {
    addEventListener: noop,
    getElementById: () => any,
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: () => any,
    body: any,
    activeElement: null
  };
  const cmStorage = {
    ready: Promise.resolve(),
    getItem: key => (key === KEY ? JSON.stringify(seed) : null),
    setItem: noop,
    setBaseline: noop
  };
  const sandbox = {
    console,
    document,
    window: any,
    localStorage: {getItem: () => null, setItem: noop},
    sessionStorage: {getItem: () => null, setItem: noop},
    showToast: noop,
    esc: value => String(value ?? ''),
    money: value => String(value),
    setTimeout: () => 0,
    clearTimeout: noop,
    setInterval: () => 0,
    clearInterval: noop,
    queueMicrotask: noop,
    requestAnimationFrame: () => 0,
    navigator: any,
    location: {},
    cmStorage,
    cmAuth: {ready: Promise.resolve()},
    cmRole: () => 'admin'
  };
  createContext(sandbox);
  for (const file of ['original-02.js', 'original-17.js', 'original-28.js']) {
    const source = readFileSync(new URL(`../public/js/${file}`, import.meta.url), 'utf8');
    runInContext(source, sandbox, {filename: file});
  }
  return sandbox;
}

function fieldExec(app, id = 'P1', name = 'Field One') {
  runInContext(`state.profiles.push({id:${JSON.stringify(id)},name:${JSON.stringify(name)},status:'Active',subData:{work:{department:'Field Executive'}}})`, app);
  return {id, name, status: 'Active', subData: {work: {department: 'Field Executive'}}};
}

test('creates a debt agreement whose first daily repayment is due tomorrow', () => {
  const app = loadApp({profiles: [], bills: [], archivedBills: []});
  const p = fieldExec(app);
  const today = app.v254Today();
  const a = app.v254CreateAgreement(p, {amount: 1000, willPay: 100, interval: 1, periodType: 'Day', startDate: today});
  assert.equal(a.installments.length, 1);
  assert.equal(a.installments[0].dueDate, app.v254AddDate(today, 1, 'Day'));
  assert.equal(a.outstanding, 1000);
  assert.equal(a.status, 'Active');
  assert.equal(app.v254DebtBlocked(p), null);
});

test('blocks book issue for a new bill debt until a later agreement is saved', () => {
  const app = loadApp({profiles: [], bills: [], archivedBills: []});
  const p = fieldExec(app);
  runInContext(`state.bills.push({id:'BL_${Date.now() - 60000}',profileId:'P1',currentDebt:250,date:'01/01/2026'})`, app);
  assert.equal(app.v254DebtBlocked(p).reason, 'New bill debt requires a Debt Period Agreement');
  app.v254CreateAgreement(p, {amount: 250, willPay: 50, interval: 1, periodType: 'Month', startDate: app.v254Today()});
  assert.equal(app.v254DebtBlocked(p), null);
});

test('blocks while a repayment is due, and an extension moves the due date', () => {
  const app = loadApp({profiles: [], bills: [], archivedBills: []});
  const p = fieldExec(app);
  const a = app.v254CreateAgreement(p, {amount: 300, willPay: 100, interval: 1, periodType: 'Day', startDate: app.v254AddDate(app.v254Today(), -3, 'Day')});
  assert.equal(app.v254DebtBlocked(p).reason, 'Debt Period repayment due');
  app.v254ExtendAgreement(a, app.v254AddDate(app.v254Today(), 2, 'Day'));
  assert.equal(app.v254DebtBlocked(p), null);
  assert.equal(a.extensions.length, 1);
  assert.equal(a.installments[0].dueDate, app.v254AddDate(app.v254Today(), -2, 'Day'));
  assert.equal(a.installments[0].revisedDueDate, app.v254AddDate(app.v254Today(), 2, 'Day'));
});

test('posts a repayment, updates outstanding and unlocks book issue', () => {
  const app = loadApp({profiles: [], bills: [], archivedBills: []});
  const p = fieldExec(app);
  const a = app.v254CreateAgreement(p, {amount: 300, willPay: 100, interval: 1, periodType: 'Day', startDate: app.v254AddDate(app.v254Today(), -1, 'Day')});
  app.v254ApplyPayment(a, 100, app.v254Today(), 'Cash');
  assert.equal(a.totalPaid, 100);
  assert.equal(a.outstanding, 200);
  assert.equal(a.installments[0].status, 'Paid');
  assert.equal(a.installments[1].dueDate, app.v254AddDate(app.v254Today(), 1, 'Day'));
  assert.equal(app.v254DebtBlocked(p), null);
});

test('a one-time urgent issue permission temporarily permits issue and is consumed', () => {
  const app = loadApp({profiles: [], bills: [], archivedBills: []});
  const p = fieldExec(app);
  app.v254CreateAgreement(p, {amount: 300, willPay: 100, interval: 1, periodType: 'Day', startDate: app.v254AddDate(app.v254Today(), -2, 'Day')});
  assert.equal(app.v254DebtBlocked(p).reason, 'Debt Period repayment due');
  app.v254GrantUrgent(p, 'DPA_TEST');
  assert.equal(app.v254DebtBlocked(p), null);
  assert.equal(app.v254ConsumeUrgent(p.id, 'BI_TEST'), true);
  assert.equal(app.v254DebtBlocked(p).reason, 'Debt Period repayment due');
});
