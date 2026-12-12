import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createContext,runInContext} from 'node:vm';

test('selecting a main tab focuses it, sub tabs keep focus and a second click restores all tabs',()=>{
  const buttons=['Overview','Inventory','Transactions'].map(name=>({dataset:{v163Group:name},current:false,toggleAttribute(key,value){this.current=value;},setAttribute(){}}));
  const bar={querySelectorAll:()=>buttons};
  const body={classList:{focused:false,toggle(key,value){this.focused=value;}}};
  const app={document:{getElementById:()=>bar,body},state:{activeTab:'Overview'},v164Group:null,v209Overview:false,allowedTabs:()=>null,renderTabs(){},renderView(){},saveState(){},goTab(name){app.state.activeTab=name;app.renderTabs();app.renderView();}};
  createContext(app);
  runInContext(readFileSync(new URL('../public/js/original-30.js',import.meta.url),'utf8'),app);
  buttons[1].onclick();
  assert.equal(app.state.activeTab,'Book');
  assert.equal(body.classList.focused,true);
  assert.equal(buttons[1].current,true);
  app.goTab('Box');
  assert.equal(buttons[1].current,true);
  buttons[1].onclick();
  assert.equal(body.classList.focused,false);
  assert.ok(buttons.every(b=>!b.current));
});
