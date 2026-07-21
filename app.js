'use strict';

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));

const TYPE_LABEL = { food: '美食', spot: '景點', transit: '交通', stay: '住宿' };

// Naver Map 連結：優先用店家自帶 naver_url，否則用韓文名、再退回中文名做搜尋
function naverUrl(place) {
  if (place.naver_url) return place.naver_url;
  const q = place.name_ko || cleanName(place.name_zh);
  return 'https://map.naver.com/p/search/' + encodeURIComponent(q);
}
// 去掉中文名裡的括號註解，讓搜尋更準
function cleanName(zh) {
  return String(zh || '').replace(/（.*?）|\(.*?\)/g, '').split(/ or | \/ |、/)[0].trim();
}

/* ---------- localStorage state ---------- */
const STORE = 'seoul2026';
function load() { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } }
function save(s) { localStorage.setItem(STORE, JSON.stringify(s)); }
let state = Object.assign({ tab: 'itinerary', day: 1, checked: {}, rate: INFO.defaultRate }, load());

/* ---------- toast ---------- */
let toastT;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 1600);
}
async function copy(text, label) {
  try { await navigator.clipboard.writeText(text); toast('已複製：' + label); }
  catch {
    const ta = el('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); ta.remove(); toast('已複製：' + label);
  }
}

/* ---------- shared bits ---------- */
function nameHtml(p) {
  const ko = p.name_ko ? ` <span class="ko">${esc(p.name_ko)}</span>` : '';
  return esc(p.name_zh) + ko;
}

function placeActions(p) {
  const wrap = el('div', 'card__actions');
  if (p.type === 'food' || p.type === 'spot' || p.type === 'stay') {
    const map = el('a', 'btn btn--map', '📍 Naver');
    map.href = naverUrl(p); map.target = '_blank'; map.rel = 'noopener';
    wrap.appendChild(map);
    if (p.name_ko) {
      const cp = el('button', 'btn btn--copy', '📋 韓文名');
      cp.onclick = () => copy(p.name_ko, p.name_ko);
      wrap.appendChild(cp);
    }
  }
  if (p.link) {
    const lk = el('a', 'btn btn--link', '🎟 ' + esc(p.link.label));
    lk.href = p.link.url; lk.target = '_blank'; lk.rel = 'noopener';
    wrap.appendChild(lk);
  }
  return wrap.children.length ? wrap : null;
}

/* ---------- view: itinerary ---------- */
function renderItinerary() {
  const v = $('#view'); v.innerHTML = '';

  const bar = el('div', 'daybar');
  TRIP.days.forEach(d => {
    const c = el('button', 'daychip' + (d.day === state.day ? ' is-active' : ''));
    c.innerHTML = `<small>DAY ${d.day}</small><b>${d.date}</b><span class="lbl">${esc(d.label || '')}</span>`;
    c.onclick = () => { state.day = d.day; save(state); renderItinerary(); };
    bar.appendChild(c);
  });
  v.appendChild(bar);

  const day = TRIP.days.find(d => d.day === state.day);
  if (day.flexNote) v.appendChild(el('div', 'flexbanner', '☔ ' + esc(day.flexNote)));

  const tl = el('div', 'timeline');
  day.items.forEach(it => {
    const item = el('div', 'tl-item');
    item.appendChild(el('span', 'tl-dot tl-dot--' + it.type));
    if (it.time) item.appendChild(el('div', 'tl-time', esc(it.time)));

    const card = el('div', 'card card--' + it.type);
    card.appendChild(el('div', 'card__name', nameHtml(it)));

    const meta = el('div', 'card__meta');
    if (it.hours)   meta.appendChild(el('span', null, '🕐 ' + esc(it.hours)));
    if (it.transit) meta.appendChild(el('span', null, '🚇 ' + esc(it.transit)));
    if (it.stay)    meta.appendChild(el('span', null, '⏱ ' + esc(it.stay)));
    if (meta.children.length) card.appendChild(meta);

    if (it.note) card.appendChild(el('div', 'card__note', esc(it.note)));
    const acts = placeActions(it); if (acts) card.appendChild(acts);

    item.appendChild(card);
    tl.appendChild(item);
  });
  v.appendChild(tl);
}

/* ---------- view: food list ---------- */
function foodKey(cat, name) { return cat + '|' + name; }
function renderFood() {
  const v = $('#view'); v.innerHTML = '';
  const total = TRIP.foodlist.reduce((n, g) => n + g.items.length, 0);
  const done = Object.values(state.checked).filter(Boolean).length;
  v.appendChild(el('div', 'flexbanner', `🍽 已吃 <b>${done}</b> / ${total} 間 · 點左側方框打勾`));

  TRIP.foodlist.forEach(group => {
    const g = el('div', 'foodgroup');
    g.appendChild(el('div', 'foodgroup__h', esc(group.category)));
    group.items.forEach(it => {
      const key = foodKey(group.category, it.name_zh);
      const on = !!state.checked[key];
      const row = el('div', 'fooditem' + (on ? ' is-done' : ''));

      const chk = el('button', 'fi-check' + (on ? ' on' : ''), '✓');
      chk.onclick = () => { state.checked[key] = !state.checked[key]; save(state); renderFood(); };
      row.appendChild(chk);

      const body = el('div', 'fi-body');
      body.appendChild(el('div', 'fi-name', nameHtml(it)));
      const sub = el('div', 'fi-sub');
      if (it.assignedDay) sub.appendChild(el('span', 'badge', '已排 DAY' + it.assignedDay));
      if (it.hours) sub.appendChild(el('span', null, '🕐 ' + esc(it.hours)));
      if (it.note)  sub.appendChild(el('span', null, esc(it.note)));
      if (sub.children.length) body.appendChild(sub);

      const acts = el('div', 'fi-actions');
      const map = el('a', 'btn btn--map', '📍 Naver');
      map.href = naverUrl(it); map.target = '_blank'; map.rel = 'noopener';
      acts.appendChild(map);
      if (it.name_ko) {
        const cp = el('button', 'btn btn--copy', '📋 韓文');
        cp.onclick = () => copy(it.name_ko, it.name_ko);
        acts.appendChild(cp);
      }
      body.appendChild(acts);
      row.appendChild(body);
      g.appendChild(row);
    });
    v.appendChild(g);
  });
}

/* ---------- view: info ---------- */
function renderInfo() {
  const v = $('#view'); v.innerHTML = '';

  // 匯率換算
  const rc = el('div', 'infocard');
  rc.appendChild(el('h3', null, '💱 匯率換算'));
  const rate = el('div', 'rate');
  const inp = el('input'); inp.type = 'number'; inp.inputMode = 'numeric'; inp.placeholder = '韓元'; inp.value = '';
  const out = el('div', 'rate__out', '≈ 0 元');
  inp.oninput = () => { const krw = parseFloat(inp.value) || 0; out.textContent = '≈ ' + Math.round(krw * state.rate).toLocaleString() + ' 元'; };
  rate.appendChild(inp); rate.appendChild(el('span', null, '韓元 →')); rate.appendChild(out);
  rc.appendChild(rate);
  rc.appendChild(el('div', 'rate__note', `目前匯率 1 韓元 ≈ ${state.rate} 台幣（可於 data.js 更新 defaultRate）`));
  v.appendChild(rc);

  // 交通
  INFO.transit.forEach(sec => {
    const c = el('div', 'infocard');
    c.appendChild(el('h3', null, '🚇 ' + esc(sec.title)));
    const ul = el('ul');
    sec.lines.forEach(l => ul.appendChild(el('li', null, esc(l))));
    c.appendChild(ul); v.appendChild(c);
  });

  // 韓文短句
  const pc = el('div', 'infocard');
  pc.appendChild(el('h3', null, '🗣 常用韓文（點一下複製）'));
  INFO.phrases.forEach(p => {
    const row = el('div', 'phrase');
    row.appendChild(el('div', 'phrase__zh', esc(p.zh)));
    const mid = el('div', 'phrase__ko'); mid.innerHTML = esc(p.ko) + `<div class="phrase__ro">${esc(p.ro)}</div>`;
    row.appendChild(mid);
    const cp = el('button', 'btn btn--copy', '📋');
    cp.onclick = () => copy(p.ko, p.ko);
    row.appendChild(cp);
    pc.appendChild(row);
  });
  v.appendChild(pc);

  // 小提醒
  INFO.tips.forEach(t => {
    const c = el('div', 'infocard');
    c.appendChild(el('h3', null, esc(t.title)));
    c.appendChild(el('div', { }, esc(t.body))); c.lastChild.className = 'rate__note'; c.lastChild.style.fontSize = '13px';
    v.appendChild(c);
  });
}

/* ---------- tab switching ---------- */
function setTab(tab) {
  state.tab = tab; save(state);
  document.querySelectorAll('.tab').forEach(b => b.classList.toggle('is-active', b.dataset.tab === tab));
  window.scrollTo(0, 0);
  ({ itinerary: renderItinerary, food: renderFood, info: renderInfo }[tab])();
}
document.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));

/* ---------- boot ---------- */
$('#tripTitle').textContent = TRIP.trip.title;
$('#tripSub').textContent = `${TRIP.trip.airline} · ${TRIP.trip.dateRange}`;
setTab(state.tab || 'itinerary');

/* ---------- service worker ---------- */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
