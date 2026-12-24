'use strict';
const PAGE = 24, COLS = 'id,created_at,title,author,note,card,shapes,downloads', small = new Map();
let rows = [], offset = 0, total = 0, seq = 0, order = 'new', lastState = null;
// desc/asc are the values older cached pages still send
const SORT = {
  new: 'created_at.desc', desc: 'created_at.desc', old: 'created_at.asc', asc: 'created_at.asc',
  pop: 'downloads.desc,created_at.desc',
  month: 'downloads_month.desc,downloads.desc,created_at.desc',
  week: 'downloads_week.desc,downloads.desc,created_at.desc',
};
// downloads in the last 30 / 7 days: computed columns added by popular.sql
const PERIOD = { month: 'downloads_month', week: 'downloads_week' }, PERIOD_TXT = { downloads_month: 'dlMonth', downloads_week: 'dlWeek' };
let periodOk = true; // false when the database does not have them yet: fall back to all-time popularity

function query() {
  const q = $('q').value.trim().replace(/[,()*%\\.:"']/g, ' ').trim();
  const o = PERIOD[order] && !periodOk ? 'pop' : order, f = PERIOD[o];
  let p = REST + '?select=' + COLS + (f ? ',' + f : '') + '&status=eq.approved&order=' + (SORT[o] || SORT.new) + ',id.asc'
    + '&limit=' + PAGE + '&offset=' + offset;
  if (q) p += '&or=' + encodeURIComponent('(title.ilike.*' + q + '*,author.ilike.*' + q + '*)');
  return p;
}
function subline(row, s) {
  const f = Object.keys(PERIOD_TXT).find(k => row[k] != null);
  const dl = f ? t(PERIOD_TXT[f], { n: row[f] }) : t('dlCount', { n: row.downloads || 0 });
  s.replaceChildren(el('span', '', row.author), el('span', '', t('layersN', { n: row.card.layers.length }) + ' · ' + dl));
}
function tile(row) {
  const b = el('button', 'tile'); b.type = 'button';
  const c = makeCanvas(240); draw(c, row.card); c.setAttribute('aria-hidden', 'true');
  const s = el('small'); subline(row, s); small.set(row.id, s);
  b.append(c, el('b', '', row.title), s);
  b.onclick = () => { history.replaceState(null, '', '#card=' + row.id); openDetail(row); };
  return b;
}
function skeleton(k) {
  return Array.from({ length: k }, () => { const s = el('div', 'skel'); s.setAttribute('aria-hidden', 'true'); s.append(el('div', 'pic'), el('div', 'bar'), el('div', 'bar')); return s; });
}
function setState(kind) {
  lastState = kind; const box = $('state'); box.replaceChildren();
  if (!kind) return;
  if (kind === 'loading') { box.append(el('span', '', t('loading'))); return; }
  const [h, sub] = { empty: ['empty', 'emptySub'], noMatch: ['noMatch', 'noMatchSub'], fail: ['loadFail', 'loadFailSub'] }[kind];
  box.append(el('b', '', t(h)), el('span', '', t(sub)));
  if (kind === 'fail') { const r = el('button', 'btn', t('retry')); r.type = 'button'; r.onclick = () => load(true); box.append(el('br'), r); }
  if (kind === 'empty') { const a = el('a', 'btn primary', t('navUpload')); a.href = 'upload.html'; box.append(el('br'), a); }
}
async function load(reset) {
  const my = ++seq;
  if (reset) { offset = 0; rows = []; $('grid').replaceChildren(...skeleton(8)); }
  setState(reset ? null : 'loading'); $('more').hidden = true;
  try {
    const [{ data, range }] = await Promise.all([api(query(), { prefer: 'count=exact' }), ready]);
    if (my !== seq) return;
    if (reset) $('grid').replaceChildren();
    total = +((range || '').split('/')[1]) || 0;
    for (const r of data) { rows.push(r); $('grid').append(tile(r)); }
    offset += data.length;
    $('count').textContent = t('count', { n: total });
    setState(rows.length ? null : ($('q').value.trim() ? 'noMatch' : 'empty'));
    $('more').hidden = offset >= total;
  } catch (e) {
    if (my !== seq) return;
    if (PERIOD[order] && periodOk && e && e.status === 400) { periodOk = false; console.warn('period sort unavailable', e); return load(reset); }
    console.error(e); $('grid').replaceChildren(); setState('fail');
  }
}
async function openFromHash() {
  const m = location.hash.match(/^#card=([0-9a-f-]{36})$/i); if (!m) return;
  try {
    await ready;
    const { data } = await api(REST + '?select=' + COLS + '&status=eq.approved&id=eq.' + m[1]);
    if (data && data[0]) openDetail(data[0]); else toast(t('notFound'));
  } catch { toast(t('loadFail')); }
}

let giftBox = null;
setupLang(() => {
  $('grid').replaceChildren(...rows.map(tile)); $('count').textContent = total ? t('count', { n: total }) : '';
  if (!rows.length) load(true); else setState(lastState);
  const d = $('detail'); if (d && d.open) d.close();
  if (giftBox) giftBox.refresh();
});
let timer;
$('q').addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => load(true), 350); });
for (const b of $('chips').querySelectorAll('button')) b.onclick = () => {
  order = b.dataset.o; for (const x of $('chips').querySelectorAll('button')) x.setAttribute('aria-pressed', String(x === b)); load(true);
};
document.addEventListener('card-downloads', e => {
  for (const f of Object.keys(PERIOD_TXT)) if (e.detail[f] != null) e.detail[f]++;
  const s = small.get(e.detail.id); if (s) subline(e.detail, s);
});
$('more').onclick = () => load(false);
window.addEventListener('hashchange', openFromHash);
load(true); openFromHash();
// Site notice: opens by itself once per visitor. Change NOTICE_ID when the notice changes, so everyone sees the new one.
const NOTICE_ID = '2026-12-23', NOTICE_KEY = 'e7pc-notice', notice = $('notice');
notice.addEventListener('close', () => { try { localStorage.setItem(NOTICE_KEY, NOTICE_ID); } catch {} });
notice.addEventListener('click', e => { if (e.target === notice) notice.close(); });
$('noticeOk').onclick = () => notice.close();
$('noticeBar').onclick = () => notice.showModal();
let noticeSeen = null; try { noticeSeen = localStorage.getItem(NOTICE_KEY); } catch {}
if (noticeSeen !== NOTICE_ID && !location.hash.startsWith('#card=')) notice.showModal(); // a shared card link opens its card instead
// Gift box: gift.json is also read by the Windows program, so both open and close on the same days.
(async () => {
  try {
    const r = await fetch('gift.json', { cache: 'no-cache' }); if (!r.ok) return;
    const event = await r.json(); for (const g of event.gifts) g.card = readCard(g.card).card;
    giftBox = GiftBox(event, {
      lang: () => LANG === 'zh-Hant' ? 'zh' : LANG, // 'zh' in gift.json is the Windows program's Traditional Chinese
      label: t, draw: (c, card) => ready.then(() => draw(c, card)),
      buttons: (gift, name) => {
        const card = { ...gift.card, sourceName: name.slice(0, 60) };
        const save = el('button', 'btn primary big', t('dlJson')), edit = el('button', 'btn big', t('openEditor')); save.type = edit.type = 'button';
        save.onclick = () => saveJson(card, name);
        edit.onclick = () => { try { localStorage.setItem('e7pc-editor-import', JSON.stringify(card)); } catch { return; } location.href = 'editor.html'; };
        return [save, edit];
      },
      foot: () => { const p = el('p', 'gift-foot'), a = el('a', '', t('toolLink')); a.href = CFG.zipKo; p.append(t('giftTool') + ' ', a, el('br'), t('useOnly')); return p; },
    });
    if (giftBox) $('noticeBar').after(giftBox.panel);
  } catch (e) { console.warn('gift box', e); }
})();
