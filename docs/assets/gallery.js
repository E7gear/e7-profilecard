'use strict';
const PAGE = 24;
let rows = [], offset = 0, total = 0, seq = 0;

function query() {
  const q = $('q').value.trim().replace(/[,()*%\\.:"']/g, ' ').trim();
  let p = REST + '?select=id,created_at,title,author,note,card,shapes&status=eq.approved&order=created_at.' + $('order').value + ',id.asc'
    + '&limit=' + PAGE + '&offset=' + offset;
  if (q) p += '&or=' + encodeURIComponent('(title.ilike.*' + q + '*,author.ilike.*' + q + '*)');
  return p;
}
function tile(row) {
  const b = el('button', 'tile'); b.type = 'button';
  const c = makeCanvas(200); draw(c, row.card);
  b.append(c, el('b', '', row.title), el('small', '', row.author + ' · ' + row.shapes + ' ' + t('shapes')));
  b.onclick = () => { history.replaceState(null, '', '#card=' + row.id); openDetail(row); };
  return b;
}
async function load(reset) {
  const my = ++seq;
  if (reset) { offset = 0; rows = []; $('grid').replaceChildren(); }
  $('state').textContent = t('loading'); $('more').hidden = true;
  try {
    const [{ data, range }] = await Promise.all([api(query(), { prefer: 'count=exact' }), ready]);
    if (my !== seq) return;
    total = +((range || '').split('/')[1]) || 0;
    for (const r of data) { rows.push(r); $('grid').append(tile(r)); }
    offset += data.length;
    $('state').textContent = rows.length ? '' : ($('q').value.trim() ? t('noMatch') : t('empty'));
    $('more').hidden = offset >= total;
  } catch (e) {
    if (my !== seq) return;
    console.error(e); $('state').textContent = t('loadFail');
  }
}
async function openFromHash() {
  const m = location.hash.match(/^#card=([0-9a-f-]{36})$/i); if (!m) return;
  try {
    await ready;
    const { data } = await api(REST + '?select=id,created_at,title,author,note,card,shapes&status=eq.approved&id=eq.' + m[1]);
    if (data && data[0]) openDetail(data[0]); else toast(t('notFound'));
  } catch { toast(t('loadFail')); }
}

setupLang(() => { $('grid').replaceChildren(...rows.map(tile)); if (!rows.length) load(true); });
let timer;
$('q').addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => load(true), 350); });
$('order').onchange = () => load(true);
$('more').onclick = () => load(false);
window.addEventListener('hashchange', openFromHash);
load(true); openFromHash();
