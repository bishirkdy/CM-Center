import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createContext,runInContext} from 'node:vm';

function tabButton(name) {
  return {
    dataset:{v163Group:name},
    hidden:false,
    classList:{toggle() {}},
    setAttribute() {},
    onclick:null
  };
}

test('navigation keeps Overview visible, focuses the selected main tab and toggles boxes without changing work',()=>{
  const names = ['Overview','Contacts','Inventory','Transactions','Accounts','Management','Resources','Search'];
  const buttons = names.map(tabButton);
  const bar = {
    innerHTML:'',
    querySelectorAll:()=>buttons,
    querySelector(selector) {
      const match = selector.match(/data-v163-group="([^"]+)"/);
      return match ? buttons.find(button => button.dataset.v163Group === match[1]) || null : null;
    }
  };
  const sub = {hidden:true,style:{},innerHTML:'',querySelectorAll:()=>[]};
  let overview = null;
  const root = {
    html:'',
    insertAdjacentHTML(position,html) {
      assert.equal(position,'afterbegin');
      this.html = html;
      overview = {querySelectorAll:()=>[],querySelector:()=>null,remove() {overview = null;}};
    }
  };
  const body = {classList:{focused:false,toggle(key,value){if (key === 'v262-focused') this.focused = value;}}};
  const document = {
    body,
    getElementById(id) {
      if (id === 'tabsBar') return bar;
      if (id === 'v163Subnav') return sub;
      if (id === 'appRoot') return root;
      if (id === 'overviewBoxesSection') return overview;
      return null;
    },
    createElement() {
      return {classList:{},style:{},querySelectorAll:()=>[]};
    }
  };
  const tabNames = ['Overview','Profile','People','Book','Box','Bill','Payments','Voucher','Digital Receipts','Day Book','Cash Book','Handover','Category','Status','Reports','Special Note','Resources','Search'];
  const app = {
    state:{activeTab:'Overview'},
    v209Overview:true,
    v164Group:null,
    allowedTabs:()=>null,
    TAB_CONFIG:tabNames.map(name => ({name,bg:'',border:'',ink:'',activeBg:'',svg:''})),
    buildOverviewBoxesHtml:()=>'<div id="overviewBoxesSection"></div>',
    bindOverviewBoxEvents() {},
    esc:value => String(value),
    document,
    renderTabs(){},
    renderView(){},
    saveState(){},
    goTab(name) {
      app.state.activeTab = name;
      app.renderTabs();
      app.renderView();
    }
  };

  createContext(app);
  runInContext(readFileSync(new URL('../public/js/original-30.js',import.meta.url),'utf8'),app);

  assert.equal(app.state.activeTab,'Profile');
  assert.equal(app.v209Overview,false);
  assert.equal(body.classList.focused,false);
  assert.ok(buttons.every(button => !button.hidden));

  buttons.find(button => button.dataset.v163Group === 'Inventory').onclick();
  assert.equal(app.state.activeTab,'Book');
  assert.equal(body.classList.focused,true);
  assert.deepEqual(buttons.filter(button => !button.hidden).map(button => button.dataset.v163Group),['Overview','Inventory']);

  app.goTab('Box');
  assert.equal(app.state.activeTab,'Box');
  assert.equal(body.classList.focused,true);
  assert.deepEqual(buttons.filter(button => !button.hidden).map(button => button.dataset.v163Group),['Overview','Inventory']);

  buttons[0].onclick();
  assert.equal(app.v209Overview,true);
  assert.ok(overview);
  assert.equal(app.state.activeTab,'Box');
  assert.equal(body.classList.focused,true);

  buttons[0].onclick();
  assert.equal(app.v209Overview,false);
  assert.equal(overview,null);
  assert.equal(app.state.activeTab,'Box');

  buttons.find(button => button.dataset.v163Group === 'Inventory').onclick();
  assert.equal(body.classList.focused,false);
  assert.ok(buttons.every(button => !button.hidden));
  assert.equal(app.state.activeTab,'Box');
});
