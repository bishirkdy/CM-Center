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
  for (const file of ['original-02.js', 'original-17.js']) {
    const source = readFileSync(new URL(`../public/js/${file}`, import.meta.url), 'utf8');
    runInContext(source, sandbox, {filename: file});
  }
  return sandbox;
}

test('derives salary groups and active periods without changing saved history', () => {
  const app = loadApp({profiles: [], bills: [], archivedBills: []});
  assert.equal(app.v253PlanGroup({group: 'G2'}, {}), 'G2');
  assert.equal(app.v253PlanGroup({}, {generalCommissionOne: '5'}), 'G1');
  assert.equal(app.v253PlanGroup({}, {generalCommissionTwo: '7'}), 'G2');
  assert.deepEqual(Array.from(app.v253ConfiguredGroups({
    generalCommissionOne: '5',
    generalCommissionTwo: '7',
    customCommissionPlans: [{name: 'Box', percent: '2', group: 'G1'}]
  })), ['G1', 'G2']);
  assert.deepEqual(Array.from(app.v253AvailableGroups({periods: [1, 2]})), ['G1', 'G2']);
  assert.deepEqual(Array.from(app.v253AvailableGroups({periods: [2]})), ['G2']);
});

test('classifies the amount band before applying category eligibility', () => {
  const app = loadApp({profiles: [], bills: [], archivedBills: []});
  assert.equal(app.v113Band(35000), 'UN');
  assert.equal(app.v113Band(35001), 'C5');
  assert.equal(app.v236Category(35000, 1, true), 'UNX');
  assert.equal(app.v236Category(120000, 1, true), 'C1X');
  const bill = {
    billType: 'Field', date: '02/12/2026', totalAmount: 120000,
    categoryFacts: {allocated: [0, 0], zero: [false, false], remaining: 0},
    lines: [{group: 'G1', amount: 120000, number: 1, before: {issueDate: '01/12/2026'}}]
  };
  assert.equal(app.v113Classify(bill).result[0].category, 'C1');
  assert.equal(app.v224Class(bill)[0].cat, 'C1');
  bill.currentDebt = 1;
  assert.equal(app.v113Classify(bill).result[0].category, 'C1X');
  assert.equal(app.v224Class(bill)[0].cat, 'C1X');
  bill.currentDebt = 0;
  bill.totalAmount = 35000;
  bill.lines[0].amount = 35000;
  bill.categoryFacts.allocated[0] = 1;
  bill.categoryFacts.zero[0] = true;
  assert.equal(app.v113Classify(bill).result[0].category, 'UNX');
  assert.equal(app.v224Class(bill)[0].cat, 'UNX');
});

test('bill cash settlement separates current debt, prior balance and new advance', () => {
  const app = loadApp({profiles: [], bills: [], archivedBills: []});
  const compute = input => app.v258BillMath(input);
  const advance = compute({net:4000,advance:500,cash:3000});
  assert.equal(advance.payable,3500);
  assert.equal(advance.balancePaid,500);
  assert.equal(advance.closingBalance,500);
  const exact = compute({net:4000,advance:500,cash:3500});
  assert.equal(exact.balancePaid,0);
  assert.equal(exact.closingAdvance,0);
  const extra = compute({net:4000,advance:500,cash:4000});
  assert.equal(extra.advancePaid,500);
  assert.equal(extra.closingAdvance,500);
  const previous = compute({net:4000,balance:2000,cash:4000});
  assert.equal(previous.expected,6000);
  assert.equal(previous.newDebt,0);
  assert.equal(previous.closingBalance,2000);
  const partial = compute({net:4000,balance:2000,cash:5000});
  assert.equal(partial.previousBalancePaid,1000);
  assert.equal(partial.advancePaid,0);
  assert.equal(partial.closingBalance,1000);
  const over = compute({net:4000,balance:2000,cash:7000});
  assert.equal(over.advancePaid,1000);
  assert.equal(over.closingAdvance,1000);
  const short = compute({net:4000,balance:2000,cash:3500});
  assert.equal(short.newDebt,500);
  assert.equal(short.closingBalance,2500);
  const deducted = compute({net:5500,baseNet:5000,cash:4000,deductedAllowance:500});
  assert.equal(deducted.balancePaid,1500);
  assert.equal(deducted.deductionReason,'Debt');
  assert.equal(deducted.closingBalance,1500);
  const normalized = compute({net:4000,advance:3000,balance:1000,cash:2000});
  assert.equal(normalized.advanceDue,2000);
  assert.equal(normalized.balanceDue,0);
});
