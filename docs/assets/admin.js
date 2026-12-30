'use strict';
const SKEY = 'e7pc-admin-session';
const PAGE = 100;
let token = null, status = 'pending', rows = [], seq = 0;

function session() {
  const h = new URLSearchParams(location.hash.slice(1));
  if (h.get('access_token')) {
    const s = { token: h.get('access_token'), exp: (+h.get('expires_at') || Date.now() / 1000 + 3000) * 1000 };
    sessionStorage.setItem(SKEY, JSON.stringify(s)); history.replaceState(null, '', location.pathname);
  }
  try { const s = JSON.parse(sessionStorage.getItem(SKEY)); if (s && s.exp > Date.now() + 30000) return s.token; } catch {}
  sessionStorage.removeItem(SKEY); return null;
}
function signedOut(text) {
  token = null; sessionStorage.removeItem(SKEY);
  $('login').hidden = false; $('logout').hidden = true; $('tabs').hidden = $('syncRow').hidden = true; $('list').replaceChildren();
  $('who').textContent = text || ''; $('state').textContent = '';
}
async function call(path, opt = {}) {
  try { return await api(path, { ...opt, token }); }
  catch (e) { if (e.status === 401) signedOut(t('expired')); throw e; }
}
// Changes one card and checks that the database really changed it (row-level security can silently skip rows).
async function change(id, method, body) {
  const { data } = await call(REST + '?id=eq.' + id + '&select=id', { method, body, prefer: 'return=representation' });
  if (!Array.isArray(data) || data.length !== 1) throw Error('no row changed');
}
function row(r) {
  const box = el('div', 'arow'), c = makeCanvas(96); draw(c, r.card);
  const info = el('div');
  info.append(el('b', '', r.title), el('div', 'muted', r.author + ' · ' + fmtDate(r.created_at) + ' · ' + r.shapes + ' ' + t('shapes') + ' · ' + t('dlCount', { n: r.downloads || 0 })));
  if (r.note) info.append(el('div', 'note', r.note));
  const stray = strayFields(r.card);
  if (stray.length) info.append(el('div', 'msg err', t('strayFields', { k: stray.map(k => k.slice(0, 40)).slice(0, 8).join(', ') })));
  const acts = el('div', 'acts');
  const btn = (k, cls, fn) => { const b = el('button', 'btn ' + cls, t(k)); b.onclick = async () => { b.disabled = true; try { await fn(); } catch (e) { console.error(e); toast(t('actFail')); b.disabled = false; } }; acts.append(b); };
  btn('view', '', async () => { openDetail(r, el('p', 'muted', 'id ' + r.id)); });
  btn('edit', '', async () => {
    if (info.querySelector('.editf')) return;
    const f = el('div', 'editf');
    const mk = (k, v, max, area) => { const l = el('label', 'f', t(k)), i = el(area ? 'textarea' : 'input', 'full'); if (!area) i.type = 'text'; i.maxLength = max; i.value = v; l.append(i); f.append(l); return i; };
    const ti = mk('fTitle', r.title, 60), au = mk('fAuthor', r.author, 30), no = mk('fNote', r.note || '', 300, true);
    const ok = el('button', 'btn primary', t('saveEdit')), no2 = el('button', 'btn ghost', t('cancel'));
    no2.onclick = () => f.remove();
    ok.onclick = async () => {
      const body = { title: ti.value.trim().slice(0, 60), author: au.value.trim().slice(0, 30), note: no.value.trim().slice(0, 300) };
      if (!body.title || !body.author) return toast(t('needFields'));
      ok.disabled = true;
      try { await change(r.id, 'PATCH', body); Object.assign(r, body); box.replaceWith(row(r)); toast(t('savedEdit')); }
      catch (e) { console.error(e); toast(t('actFail')); ok.disabled = false; }
    };
    const bar = el('div', 'dbtns'); bar.append(ok, no2); f.append(bar); info.append(f); ti.focus();
  });
  const set = s => async () => { await change(r.id, 'PATCH', { status: s, reviewed_at: new Date().toISOString() }); box.remove(); toast(t('done')); };
  if (r.status !== 'approved') btn('approve', 'primary', set('approved'));
  if (r.status !== 'rejected') btn('reject', '', set('rejected'));
  btn('remove', 'danger', async () => { if (!confirm(t('confirmDel'))) return; await change(r.id, 'DELETE'); box.remove(); toast(t('deleted')); });
  box.append(c, info, acts); return box;
}
// Commission artists: hide or unhide (hidden artists are unlisted and cannot receive requests).
function artistRow(a) {
  const box = el('div', 'arow cm-arow');
  const info = el('div'), name = el('b', '', a.display_name + ' ');
  if (a.hidden) name.append(el('span', 'cm-status st-declined', t('cmHiddenTag')));
  info.append(name, el('div', 'cm-meta'), el('div', 'muted', t('cmAdminRow', { w: a.works, r: a.requests, d: fmtDate(a.created_at) })));
  info.children[1].append(badge(a), roleChip(a), statusChip(a.open ? 'open' : 'closed')); info.children[1].lastChild.textContent = t(a.open ? 'cmOpen' : 'cmClosed');
  if (a.bio) info.append(el('div', 'note', a.bio.slice(0, 300)));
  const acts = el('div', 'acts');
  const view = el('a', 'btn', t('view')); view.href = pageOf(a.user_id); view.target = '_blank'; view.rel = 'noopener';
  const hide = el('button', 'btn ' + (a.hidden ? 'primary' : 'danger'), t(a.hidden ? 'cmUnhide' : 'cmHide'));
  hide.onclick = async () => {
    hide.disabled = true;
    try {
      const { data } = await call('/rest/v1/rpc/commission_admin_hide', { method: 'POST', body: { p_artist: a.user_id, p_hidden: !a.hidden } });
      if (data !== true) throw Error('no row changed');
      a.hidden = !a.hidden; if (a.hidden) a.open = false; box.replaceWith(artistRow(a)); toast(t('done'));
    } catch (e) { console.error(e); toast(t('actFail')); hide.disabled = false; }
  };
  acts.append(view, hide); box.append(avatar(a, 72), info, acts); return box;
}
// ---------- published works: designs come from the site's own files; only what is not there yet is read from the database ----------
async function designs(ids) {
  const out = {};
  for (let i = 0; i < ids.length; i += 40) {
    const { data } = await call(REST + '?select=id,card&id=in.(' + ids.slice(i, i + 40).join(',') + ')');
    for (const r of data) out[r.id] = r.card;
  }
  return out;
}
async function fillCards(data) {
  if (!Works.list) await Works.load().catch(() => {});
  const have = new Set((Works.list || []).map(r => r.id));
  await Promise.all(data.map(async r => { if (have.has(r.id)) r.card = await Works.card(r.id).catch(() => null); }));
  const left = data.filter(r => !r.card), got = left.length ? await designs(left.map(r => r.id)) : {};
  for (const r of left) r.card = got[r.id];
}
// Saves cards_sync_*.json for sync_cards.py: every published work without its design, plus the designs the site lacks.
async function exportForSite() {
  await Works.load(); // the files as they are now, not as they were when the page opened
  const have = new Set(Works.list.map(r => r.id)), works = [];
  for (let last = null, more = true; more;) {
    const after = last ? '&id=gt.' + last : '';
    const { data } = await call(REST + '?select=id,created_at,title,author,note,layers:shapes,downloads,downloads_month,downloads_week&status=eq.approved' + after + '&order=id.asc&limit=500');
    works.push(...data); more = data.length === 500; if (more) last = data[data.length - 1].id;
  }
  const fresh = works.filter(r => !have.has(r.id)).map(r => r.id), cards = await designs(fresh), now = new Set(works.map(r => r.id));
  if (fresh.some(id => !cards[id])) throw Error('a design is missing');
  const d = new Date(), z = n => String(n).padStart(2, '0'), a = el('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify({ version: 1, at: d.toISOString(), works, cards })], { type: 'application/json' }));
  a.download = 'cards_sync_' + d.getFullYear() + z(d.getMonth() + 1) + z(d.getDate()) + '_' + z(d.getHours()) + z(d.getMinutes()) + '.json';
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  return { n: works.length, a: fresh.length, r: Works.list.filter(r => !now.has(r.id)).length };
}
$('sync').onclick = async () => {
  $('sync').disabled = true; $('syncMsg').textContent = t('loading');
  try { $('syncMsg').textContent = t('syncDone', await exportForSite()); }
  catch (e) { console.error(e); $('syncMsg').textContent = t('actFail'); } finally { $('sync').disabled = false; }
};
async function list() {
  const my = ++seq; // a newer tab click cancels this load
  $('state').textContent = t('loading'); $('list').replaceChildren();
  if (status === 'artists') {
    try {
      const { data } = await call('/rest/v1/rpc/commission_admin_artists', { method: 'POST', body: {} });
      if (my !== seq) return;
      $('list').replaceChildren(...data.map(artistRow)); $('state').textContent = data.length ? '' : t('cmNoArtists');
    } catch (e) { console.error(e); if (token) $('state').textContent = t('loadFail'); }
    return;
  }
  try {
    const order = status === 'pending' ? 'asc' : 'desc';
    await ready; rows = [];
    // Load every card, one page at a time. Paging by the last loaded card (not by offset) stays correct when cards are changed meanwhile.
    for (let last = null, more = true; more;) {
      const op = order === 'asc' ? 'gt' : 'lt';
      const after = last ? '&or=' + encodeURIComponent('(created_at.' + op + '."' + last.created_at + '",and(created_at.eq."' + last.created_at + '",id.' + op + '.' + last.id + '))') : '';
      const { data } = await call(REST + '?select=id,created_at,title,author,note,' + (status === 'approved' ? '' : 'card,') + 'shapes,status,downloads&status=eq.' + status + after + '&order=created_at.' + order + ',id.' + order + '&limit=' + PAGE);
      if (status === 'approved') await fillCards(data);
      if (my !== seq) return;
      rows.push(...data); $('list').append(...data.map(row));
      last = data[data.length - 1]; more = data.length === PAGE;
    }
    $('state').textContent = rows.length ? '' : t('nothing');
  } catch (e) { console.error(e); if (token && my === seq) $('state').textContent = t('loadFail'); }
}
async function start() {
  token = session();
  if (!token) return signedOut('');
  try {
    const { data: user } = await call('/auth/v1/user');
    const name = (user.user_metadata && (user.user_metadata.user_name || user.user_metadata.preferred_username)) || user.email || user.id;
    const { data: isAdmin } = await call('/rest/v1/rpc/is_profile_card_admin', { method: 'POST', body: {} });
    $('login').hidden = true; $('logout').hidden = false;
    if (!isAdmin) { $('who').textContent = name + ' · ' + t('notAdmin') + ' (user id: ' + user.id + ')'; return; }
    $('who').textContent = name; $('tabs').hidden = $('syncRow').hidden = false; list();
  } catch (e) { if (e.status !== 401) console.error(e); if (token) $('who').textContent = t('loadFail'); }
}

setupLang(() => { if (token && !$('tabs').hidden) list(); });
$('login').onclick = () => {
  location.href = CFG.url + '/auth/v1/authorize?provider=github&redirect_to=' + encodeURIComponent(location.origin + location.pathname);
};
$('logout').onclick = async () => { try { await api('/auth/v1/logout', { method: 'POST', token }); } catch {} signedOut(''); };
for (const b of $('tabs').querySelectorAll('button')) b.onclick = () => {
  status = b.dataset.s; for (const x of $('tabs').querySelectorAll('button')) x.setAttribute('aria-pressed', String(x === b)); list();
};
start();
