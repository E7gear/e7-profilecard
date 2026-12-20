'use strict';
// Artist studio: Discord sign-in, registration, profile, works (storage bucket) and the request inbox.
let me = null, mine = null, works = [], inbox = [], tab = 'waiting';
const GROUPS = { waiting: ['pending'], active: ['accepted'], closed: ['declined', 'cancelled', 'done'] };

function signedOut(text) {
  me = mine = null; $('login').hidden = false; $('logout').hidden = true; $('loginNote').hidden = false;
  $('studio').hidden = true; $('reg').hidden = true; $('who').textContent = text || ''; $('state').replaceChildren();
}
async function storage(method, path, blob) {
  const token = await Auth.token(); if (!token) throw Object.assign(Error('signed out'), { status: 401 });
  const h = { apikey: CFG.key, Authorization: 'Bearer ' + token };
  if (blob) h['Content-Type'] = blob.type;
  const r = await fetch(CFG.url + '/storage/v1/object/' + PORTFOLIO + '/' + path, { method, headers: h, body: blob });
  if (!r.ok) throw Object.assign(Error('storage ' + r.status + ' ' + await r.text()), { status: r.status });
}

function profile() {
  $('myBadge').replaceChildren(avatar(mine, 40), badge(mine), methodChip(mine.method));
  for (const r of document.querySelectorAll('input[name=method]')) r.checked = r.value === mine.method;
  $('dname').value = mine.display_name; $('bio').value = mine.bio; $('open').checked = mine.open;
  $('myPage').href = 'artist.html?id=' + encodeURIComponent(mine.user_id);
  $('hiddenNote').hidden = !mine.hidden;
}
function worksView() {
  $('works').replaceChildren(...works.map(w => {
    const box = el('div', 'cm-work own'), img = el('img'); img.src = workUrl(w.path); img.alt = ''; img.loading = 'lazy';
    const del = el('button', 'btn danger', t('cmDelWork')); del.type = 'button';
    del.onclick = async () => {
      if (!confirm(t('cmConfirmDelWork'))) return;
      del.disabled = true;
      try {
        await acall('/rest/v1/commission_works?id=eq.' + w.id, { method: 'DELETE' });
        await storage('DELETE', w.path).catch(e => console.warn(e));
        works = works.filter(x => x !== w); worksView();
      } catch (e) { console.error(e); toast(t('cmActFail')); del.disabled = false; }
    };
    box.append(img, del); return box;
  }));
  if (!works.length) $('works').replaceChildren(el('p', 'muted', t('cmNoWorks')));
  $('wpick').disabled = works.length >= 30;
}
function inboxView() {
  for (const b of $('tabs').querySelectorAll('button')) {
    const n = inbox.filter(r => GROUPS[b.dataset.s].includes(r.status)).length, u = inbox.some(r => r.unread && GROUPS[b.dataset.s].includes(r.status));
    b.textContent = t(b.dataset.t) + (n ? ' ' + n : ''); b.classList.toggle('dot', u);
    b.setAttribute('aria-pressed', String(b.dataset.s === tab));
  }
  const rows = inbox.filter(r => GROUPS[tab].includes(r.status));
  $('inbox').replaceChildren(...rows.map(r => {
    const a = el('a', 'cm-mine-row' + (r.unread ? ' unread' : '')); a.href = 'room.html?id=' + encodeURIComponent(r.id);
    a.append(el('b', '', r.title), el('small', 'muted', t('cmBy', { n: r.requester_name }) + ' · ' + fmtTime(r.last_message_at)));
    if (r.unread) a.append(el('span', 'cm-new', t('cmNew')));
    a.append(statusChip(r.status)); return a;
  }));
  if (!rows.length) $('inbox').replaceChildren(el('p', 'muted', t('cmInboxEmpty')));
}
async function loadInbox() { try { inbox = await arpc('commission_inbox'); inboxView(); } catch (e) { console.error(e); } }

async function start() {
  Auth.load();
  if (Auth.error) toast(t('cmLoginFail', { e: Auth.error }));
  if (!Auth.s) return signedOut('');
  $('state').textContent = t('loading');
  try {
    const { data: user } = await acall('/auth/v1/user');
    me = user;
    const ids = (user.identities || []).filter(i => i.provider === 'discord');
    const name = ids.length ? '@' + ((ids[0].identity_data || {}).full_name || (ids[0].identity_data || {}).name || '') : (user.email || '');
    $('who').textContent = t('cmSignedAs', { n: name }); $('login').hidden = true; $('logout').hidden = false; $('loginNote').hidden = true;
    const { data } = await acall('/rest/v1/commission_artists?select=*&user_id=eq.' + user.id);
    $('state').replaceChildren();
    if (!data.length) {
      $('reg').hidden = false; $('studio').hidden = true;
      $('register').disabled = !ids.length; $('regNote').hidden = !!ids.length;
      if (ids.length) {
        const d = ids[0].identity_data || {};
        $('regBadge').replaceChildren(avatar({ discord_avatar: d.avatar_url, display_name: d.full_name || '?' }, 40), el('b', '', '@' + (d.full_name || String(d.name || '').split('#')[0])));
      }
      return;
    }
    mine = data[0]; $('reg').hidden = true; $('studio').hidden = false; profile();
    const [{ data: w }] = await Promise.all([acall('/rest/v1/commission_works?select=id,path,caption&artist_id=eq.' + user.id + '&order=created_at.desc'), loadInbox()]);
    works = w; worksView();
  } catch (e) {
    if (e.status === 401) return signedOut(t('expired'));
    console.error(e); $('state').replaceChildren(el('b', '', t('cmLoadFail')), document.createTextNode(t('loadFailSub')));
  }
}

setupLang(() => { if (mine) { profile(); worksView(); inboxView(); } });
$('login').onclick = () => Auth.login();
$('logout').onclick = async () => { await Auth.logout(); signedOut(''); };
$('register').onclick = async () => {
  $('register').disabled = true;
  try { await arpc('commission_register'); await start(); }
  catch (e) { console.error(e); toast(/discord required/.test(e.message) ? t('cmNeedDiscord') : t('cmActFail')); $('register').disabled = false; }
};
$('refresh').onclick = async () => {
  try { mine = await arpc('commission_register'); profile(); toast(t('cmRefreshed')); } catch (e) { console.error(e); toast(t('cmActFail')); }
};
$('save').onclick = async () => {
  const m = document.querySelector('input[name=method]:checked');
  const body = { display_name: $('dname').value.trim().slice(0, 30), bio: $('bio').value.trim().slice(0, 1500), open: $('open').checked, method: m ? m.value : null };
  if (!body.display_name) return toast(t('cmNeed'));
  if (body.open && !body.method) return toast(t('cmNeedMethod'));
  $('save').disabled = true;
  try {
    const { data } = await acall('/rest/v1/commission_artists?user_id=eq.' + mine.user_id, { method: 'PATCH', body, prefer: 'return=representation' });
    if (!data || data.length !== 1) throw Error('no row');
    mine = data[0]; profile(); toast(t('cmSaved'));
  } catch (e) { console.error(e); toast(t('cmActFail')); } finally { $('save').disabled = false; }
};
$('wpick').onclick = () => $('wfile').click();
$('wfile').onchange = async e => {
  const list = [...e.target.files].slice(0, 30 - works.length); e.target.value = '';
  const m = $('wmsg'); m.className = 'msg';
  for (let i = 0; i < list.length; i++) {
    m.textContent = t('cmUploading', { i: i + 1, n: list.length });
    try {
      const blob = await shrink(list[i], 1800, 1500000), path = mine.user_id + '/' + uuid() + '.jpg';
      await storage('POST', path, blob);
      const { data } = await acall('/rest/v1/commission_works', { method: 'POST', body: { artist_id: mine.user_id, path, caption: '' }, prefer: 'return=representation' });
      works.unshift(data[0]); worksView();
    } catch (err) { console.error(err); m.textContent = err.message === t('cmBadImage') ? err.message : t('cmActFail'); m.className = 'msg err'; return; }
  }
  m.textContent = '';
};
for (const b of $('tabs').querySelectorAll('button')) b.onclick = () => { tab = b.dataset.s; inboxView(); };
$('leave').onclick = async () => {
  if (!confirm(t('cmConfirmLeave'))) return;
  try {
    for (const w of works) await storage('DELETE', w.path).catch(() => {});
    await arpc('commission_unregister'); toast(t('cmLeft')); mine = null; works = []; await start();
  } catch (e) { console.error(e); toast(t('cmActFail')); }
};
document.addEventListener('visibilitychange', () => { if (!document.hidden && mine) loadInbox(); });
setInterval(() => { if (!document.hidden && mine) loadInbox(); }, 30000);
start();
