let v262FocusedGroup = null;
const v262AllGroups = [
  ['Contacts', ['Profile', 'People']],
  ['Inventory', ['Book', 'Box']],
  ['Transactions', ['Bill', 'Payments', 'Voucher', 'Digital Receipts']],
  ['Accounts', ['Day Book', 'Cash Book', 'Handover']],
  ['Management', ['Category', 'Status', 'Reports', 'Special Note']],
  ['Resources', ['Resources']],
  ['Search', ['Search']]
];

function v262Groups() {
  const available = typeof allowedTabs === 'function' ? allowedTabs() : null;
  const groups = v262AllGroups
    .map(([name, items]) => [name, available ? items.filter(tab => available.includes(tab)) : items.slice()])
    .filter(([, items]) => items.length);
  return [['Overview', ['Overview']], ...groups];
}

function v262WorkingTab(groups) {
  const tabs = groups.flatMap(([, items]) => items);
  if (state.activeTab === 'Overview' || !tabs.includes(state.activeTab)) {
    const first = groups.find(([name, items]) => name !== 'Overview' && items.length);
    if (first) state.activeTab = first[1][0];
  }
}

function v262SyncOverviewButton() {
  const bar = document.getElementById('tabsBar');
  const btn = bar && bar.querySelector('[data-v163-group="Overview"]');
  if (!btn) return;
  btn.classList.toggle('active', !!v209Overview);
  btn.setAttribute('aria-pressed', String(!!v209Overview));
}

function v262ToggleOverview() {
  const root = document.getElementById('appRoot');
  if (!root) return;
  v209Overview = !v209Overview;
  const existing = document.getElementById('overviewBoxesSection');
  if (v209Overview && !existing) {
    root.insertAdjacentHTML('afterbegin', buildOverviewBoxesHtml());
    bindOverviewBoxEvents();
  } else if (!v209Overview && existing) {
    existing.remove();
  }
  v262SyncOverviewButton();
}

function v262ActivateMainTab(name) {
  if (name === 'Overview') {
    v262ToggleOverview();
    return;
  }
  const groups = v262Groups();
  const group = groups.find(([groupName]) => groupName === name);
  if (!group) return;
  if (v262FocusedGroup === name) {
    v262FocusedGroup = null;
    v164Group = null;
    renderTabs();
    renderView();
    return;
  }
  v262FocusedGroup = name;
  v164Group = null;
  if (!group[1].includes(state.activeTab)) state.activeTab = group[1][0];
  saveState('navigation');
  renderTabs();
  renderView();
}

renderTabs = function () {
  const bar = document.getElementById('tabsBar');
  if (!bar) return;
  const groups = v262Groups();
  v262WorkingTab(groups);
  if (v262FocusedGroup && !groups.some(([name]) => name === v262FocusedGroup)) {
    v262FocusedGroup = null;
  }
  const focused = groups.find(([name]) => name === v262FocusedGroup) || null;
  const current = focused || groups.find(([, items]) => items.includes(state.activeTab)) || groups[1] || groups[0];
  const visible = new Set(['Overview']);
  if (focused) visible.add(focused[0]);
  else groups.forEach(([name]) => visible.add(name));

  const button = (cfg, label, attr, active) => `<button type="button" ${attr}="${esc(label)}" style="--tab-bg:${cfg.bg};--tab-border:${cfg.border};--tab-ink:${cfg.ink};--tab-active-bg:${cfg.activeBg}" class="tab-btn ${active ? 'active' : ''}" aria-pressed="${active}">${cfg.svg}<span>${esc(label)}</span></button>`;
  bar.innerHTML = groups.map(([name, items]) => {
    const cfg = TAB_CONFIG.find(entry => entry.name === items[0]);
    const active = name === 'Overview' ? !!v209Overview : name === current[0];
    return button(cfg, name, 'data-v163-group', active);
  }).join('');

  for (const btn of bar.querySelectorAll('[data-v163-group]')) {
    const name = btn.dataset.v163Group;
    btn.hidden = !visible.has(name);
    btn.classList.toggle('active', name === 'Overview' ? !!v209Overview : name === current[0]);
    btn.setAttribute('aria-pressed', String(name === 'Overview' ? !!v209Overview : name === (focused && focused[0])));
    btn.onclick = () => v262ActivateMainTab(name);
  }

  let sub = document.getElementById('v163Subnav');
  if (!sub) {
    sub = document.createElement('div');
    sub.id = 'v163Subnav';
    sub.className = 'nav-bar';
    bar.after(sub);
  }
  const items = current[0] === 'Overview' ? [] : current[1];
  sub.hidden = items.length <= 1;
  sub.style.display = sub.hidden ? 'none' : '';
  sub.innerHTML = sub.hidden ? '' : items.map(name => {
    const cfg = TAB_CONFIG.find(entry => entry.name === name);
    return button(cfg, name, 'data-tab-btn', state.activeTab === name);
  }).join('');
  sub.querySelectorAll('[data-tab-btn]').forEach(btn => {
    btn.onclick = () => goTab(btn.dataset.tabBtn);
  });

  document.body.classList.toggle('v262-focused', !!v262FocusedGroup);
  v262SyncOverviewButton();
};

const v262OldGoTab = goTab;
goTab = function (name) {
  if (name === 'Overview') {
    v262ToggleOverview();
    return;
  }
  if (v262FocusedGroup) {
    const group = v262Groups().find(([groupName]) => groupName === v262FocusedGroup);
    if (!group || !group[1].includes(name)) v262FocusedGroup = null;
  }
  return v262OldGoTab(name);
};

bindOverviewBoxEvents = function () {
  const root = document.getElementById('overviewBoxesSection');
  if (!root) return;
  const show = side => {
    root.querySelectorAll(`[data-side="${side}"] .v206slide`).forEach((el, i) => { el.hidden = i !== v206Index[side]; });
  };
  const setPair = (side, on) => {
    v206Expanded[side] = on;
    root.querySelectorAll(`[data-side="${side}"] .ov-details`).forEach(el => { el.hidden = !on; });
    const box = root.querySelector(`[data-side="${side}"]`);
    if (box) box.setAttribute('aria-expanded', String(on));
  };
  const setHandover = on => {
    ovExpanded.HandOver = on;
    const box = document.getElementById('cardHandOver');
    if (box) box.setAttribute('aria-expanded', String(on));
    if (typeof v153Live === 'function') v153Live();
  };
  const isControl = e => e.target.closest('button,a,input,select,textarea,label,#rupeeRevealBtn');

  root.querySelectorAll('.v206pair').forEach(el => {
    const side = Number(el.dataset.side);
    el.addEventListener('click', e => {
      if (!isControl(e)) setPair(side, !v206Expanded[side]);
    });
    el.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && !isControl(e)) {
        e.preventDefault();
        setPair(side, !v206Expanded[side]);
      }
    });
  });
  root.querySelectorAll('[data-v206arrow]').forEach(el => {
    el.onclick = e => {
      e.stopPropagation();
      const side = Number(el.dataset.v206arrow);
      v206Index[side] = 1 - v206Index[side];
      show(side);
    };
  });

  const hand = document.getElementById('cardHandOver');
  if (hand) {
    hand.addEventListener('click', e => {
      if (e.target.closest('#rupeeRevealBtn')) return;
      setHandover(!ovExpanded.HandOver);
    });
    hand.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('#rupeeRevealBtn')) {
        e.preventDefault();
        setHandover(!ovExpanded.HandOver);
      }
    });
  }

  const btn = document.getElementById('rupeeRevealBtn');
  if (btn) {
    btn.onclick = e => {
      e.stopPropagation();
      handOverAmtVisible = !handOverAmtVisible;
      btn.setAttribute('aria-pressed', String(handOverAmtVisible));
      if (typeof v153Live === 'function') v153Live();
    };
  }
  if (typeof v153Live === 'function') v153Live();
};

const v262OldRenderView = renderView;
renderView = function () {
  const groups = v262Groups();
  v262WorkingTab(groups);
  v262OldRenderView();
  v262SyncOverviewButton();
};

v209Overview = false;
v262FocusedGroup = null;
v164Group = null;
v262WorkingTab(v262Groups());
renderTabs();
renderView();
