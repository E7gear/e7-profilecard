'use strict';
const PAGE = 24, COLS = 'id,created_at,title,author,note,card,shapes,downloads', small = new Map();
let rows = [], offset = 0, total = 0, seq = 0, filter = 'all', lastState = null;

function query() {
  const q = $('q').value.trim().replace(/[,()*%\\.:"']/g, ' ').trim();
  // desc/asc are the values older cached pages still send
  const order = { new: 'created_at.desc', desc: 'created_at.desc', old: 'created_at.asc', asc: 'created_at.asc', pop: 'downloads.desc,created_at.desc' }[$('order').value] || 'created_at.desc';
  let p = REST + '?select=' + COLS + '&status=eq.approved&order=' + order + ',id.asc'
    + '&limit=' + PAGE + '&offset=' + offset;
  if (q) p += '&or=' + encodeURIComponent('(title.ilike.*' + q + '*,author.ilike.*' + q + '*)');
  if (filter === 'text') p += '&card-%3Etexts=not.is.null';
  if (filter === 'small') p += '&shapes=lte.100';
  return p;
}
function subline(row, s) {
  s.replaceChildren(el('span', '', row.author), el('span', '', t('layersN', { n: row.card.layers.length }) + ' · ' + t('dlCount', { n: row.downloads || 0 })));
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
    setState(rows.length ? null : ($('q').value.trim() || filter !== 'all' ? 'noMatch' : 'empty'));
    $('more').hidden = offset >= total;
  } catch (e) {
    if (my !== seq) return;
    console.error(e); $('grid').replaceChildren(); setState('fail');
  }
}
// Hero: the three most downloaded works, the top one in front.
async function feature() {
  try {
    const [{ data }] = await Promise.all([api(REST + '?select=' + COLS + '&status=eq.approved&order=downloads.desc,created_at.desc&limit=3'), ready]);
    if (!data || data.length < 1) return;
    const pick = [data[1] || data[0], data[2] || data[1] || data[0], data[0]];
    const cs = pick.map((r, i) => { const c = makeCanvas(i === 2 ? 260 : 190); draw(c, r.card); return c; });
    cs[0].setAttribute('aria-hidden', 'true'); cs[1].setAttribute('aria-hidden', 'true');
    cs[2].setAttribute('role', 'img'); cs[2].setAttribute('aria-label', data[0].title);
    cs[2].onclick = () => { history.replaceState(null, '', '#card=' + data[0].id); openDetail(data[0]); };
    $('stack').replaceChildren(...cs);
    $('featCap').textContent = data[0].title + ' — ' + data[0].author;
    $('feature').hidden = false;
  } catch (e) { console.warn(e); }
}
async function openFromHash() {
  const m = location.hash.match(/^#card=([0-9a-f-]{36})$/i); if (!m) return;
  try {
    await ready;
    const { data } = await api(REST + '?select=' + COLS + '&status=eq.approved&id=eq.' + m[1]);
    if (data && data[0]) openDetail(data[0]); else toast(t('notFound'));
  } catch { toast(t('loadFail')); }
}

setupLang(() => {
  $('grid').replaceChildren(...rows.map(tile)); $('count').textContent = total ? t('count', { n: total }) : '';
  if (!rows.length) load(true); else setState(lastState);
  const d = $('detail'); if (d && d.open) d.close();
});
let timer;
$('q').addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => load(true), 350); });
$('order').onchange = () => load(true);
for (const b of $('chips').querySelectorAll('button')) b.onclick = () => {
  filter = b.dataset.f; for (const x of $('chips').querySelectorAll('button')) x.setAttribute('aria-pressed', String(x === b)); load(true);
};
document.addEventListener('card-downloads', e => { const s = small.get(e.detail.id); if (s) subline(e.detail, s); });
$('more').onclick = () => load(false);
window.addEventListener('hashchange', openFromHash);
load(true); feature(); openFromHash();
