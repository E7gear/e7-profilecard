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

function availView() {
  for (const b of $('avail').children) b.setAttribute('aria-pressed', String(!!b.dataset.open === mine.open));
  $('avail').firstElementChild.textContent = t(isStaff(mine) ? 'cmStaffOpen' : 'cmOpen');
  $('availBox').classList.toggle('is-open', mine.open);
  $('availH').textContent = t(!mine.open ? 'cmAvailOffH' : isStaff(mine) ? 'cmAvailStaffH' : 'cmAvailOnH');
  $('availNote').textContent = t(mine.open ? 'cmAvailOn' : 'cmAvailOff', { s: $('avail').firstElementChild.textContent });
}
// Saves at once and touches nothing else, so unsaved text in the profile form stays.
async function setOpen(open) {
  if (open === mine.open) return;
  const m = document.querySelector('input[name=method]:checked'), body = { open };
  if (open && !mine.method) {
    if (!m) { toast(t('cmNeedMethod')); document.querySelector('.cm-method-pick').scrollIntoView({ block: 'center' }); document.querySelector('input[name=method]').focus({ preventScroll: true }); return; }
    body.method = m.value;
  }
  const btns = [...$('avail').children]; for (const b of btns) b.disabled = true;
  try {
    const { data } = await acall('/rest/v1/commission_artists?user_id=eq.' + mine.user_id, { method: 'PATCH', body, prefer: 'return=representation' });
    if (!data || data.length !== 1) throw Error('no row');
    mine = data[0]; availView(); $('myBadge').replaceChildren(avatar(mine, 40), badge(mine), roleChip(mine));
    toast(t('cmAvailSaved', { s: btns[mine.open ? 0 : 1].textContent }));
  } catch (e) { console.error(e); toast(t('cmActFail')); } finally { for (const b of btns) b.disabled = false; }
}
function profile() {
  availView();
  $('myBadge').replaceChildren(avatar(mine, 40), badge(mine), roleChip(mine));
  document.querySelector('.cm-method-pick').hidden = isStaff(mine); // the operator takes inquiries, not commissions
  for (const r of document.querySelectorAll('input[name=method]')) r.checked = r.value === mine.method;
  $('dname').value = mine.display_name; $('bio').value = mine.bio;
  $('myPage').href = 'artist.html?id=' + encodeURIComponent(mine.user_id);
  $('hiddenNote').hidden = !mine.hidden;
}
const GRIP = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="9" cy="5" r="2"/><circle cx="15" cy="5" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="9" cy="19" r="2"/><circle cx="15" cy="19" r="2"/></svg>';
let stopDrag = null, savedOrder = [], orderJob = Promise.resolve();
// Saves run one after another so a slow earlier save can never land on top of a later one.
function saveOrder() {
  const next = works.slice();
  orderJob = orderJob.then(async () => {
    const ids = next.filter(w => works.includes(w)).map(w => w.id); if (!ids.length) return;
    try { await arpc('commission_works_reorder', { p_ids: ids }); savedOrder = ids; toast(t('cmOrderSaved')); }
    catch (e) {
      console.error(e); toast(t('cmActFail'));
      const at = w => savedOrder.indexOf(w.id); works.sort((a, b) => at(a) - at(b)); worksView();
    }
  });
}
function moveWork(from, to) {
  if (to < 0 || to >= works.length || to === from) return false;
  works.splice(to, 0, works.splice(from, 1)[0]); worksView(); saveOrder(); return true;
}
// Mouse: drag anywhere on the image. Touch: only the grip starts a drag, so the page still scrolls.
function dragWork(box, e) {
  if (e.button || stopDrag || works.length < 2) return;
  const grid = $('works'), r = box.getBoundingClientRect(), from = [...grid.children].indexOf(box), dx = e.clientX - r.left, dy = e.clientY - r.top;
  let ghost = null, x = e.clientX, y = e.clientY, raf = 0;
  const place = () => {
    ghost.style.left = x - dx + 'px'; ghost.style.top = y - dy + 'px';
    const cx = x - dx + r.width / 2, cy = y - dy + r.height / 2;
    const over = [...grid.children].find(c => { const b = c.getBoundingClientRect(); return cx >= b.left && cx <= b.right && cy >= b.top && cy <= b.bottom; });
    if (over && over !== box) { const k = [...grid.children]; k.indexOf(over) > k.indexOf(box) ? over.after(box) : over.before(box); }
  };
  const scroll = () => { const v = y < 70 ? -10 : y > innerHeight - 70 ? 10 : 0; if (v) { scrollBy(0, v); place(); } raf = requestAnimationFrame(scroll); };
  const move = ev => {
    if (ev.pointerId !== e.pointerId) return;
    x = ev.clientX; y = ev.clientY;
    if (!ghost) {
      if (Math.hypot(x - e.clientX, y - e.clientY) < 5) return;
      ghost = box.cloneNode(true); ghost.classList.add('ghost'); ghost.setAttribute('aria-hidden', 'true'); ghost.style.width = r.width + 'px'; ghost.style.height = r.height + 'px';
      document.body.append(ghost); box.classList.add('hole'); document.documentElement.classList.add('dragging-work'); scroll();
    }
    place();
  };
  const end = drop => {
    cancelAnimationFrame(raf); stopDrag = null; if (ghost) ghost.remove(); box.classList.remove('hole'); document.documentElement.classList.remove('dragging-work');
    window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', cancel); window.removeEventListener('keydown', key);
    const to = [...grid.children].indexOf(box);
    if (ghost && !(drop && moveWork(from, to)) && to !== from) worksView();
  };
  const up = ev => { if (ev.pointerId === e.pointerId) end(true); }, cancel = ev => { if (ev.pointerId === e.pointerId) end(false); }, key = ev => { if (ev.key === 'Escape') end(false); };
  window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', cancel); window.addEventListener('keydown', key);
  stopDrag = () => end(false);
}
function worksView() {
  if (stopDrag) stopDrag();
  $('works').replaceChildren(...works.map((w, i) => {
    const box = el('div', 'cm-work own'), img = el('img'); img.src = workUrl(w.path); img.alt = ''; img.loading = 'lazy'; img.draggable = false;
    const grip = el('button', 'cm-grip'); grip.type = 'button'; grip.innerHTML = GRIP; grip.setAttribute('aria-label', t('cmMoveWork', { i: i + 1, n: works.length }));
    grip.onkeydown = e => {
      const d = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key]; if (!d) return;
      e.preventDefault(); if (moveWork(i, i + d)) $('works').children[i + d].querySelector('.cm-grip').focus();
    };
    box.onpointerdown = e => { if (!e.target.closest('.btn') && (e.pointerType === 'mouse' || e.target.closest('.cm-grip'))) dragWork(box, e); };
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
    box.append(img, ...(works.length > 1 ? [grip] : []), del); return box;
  }));
  if (!works.length) $('works').replaceChildren(el('p', 'muted', t('cmNoWorks')));
  $('wpick').disabled = works.length >= 30; $('orderHint').hidden = works.length < 2;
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
  setUnread(inbox.filter(r => r.unread).length);
}
async function loadInbox() { try { inbox = await arpc('commission_inbox'); inboxView(); } catch (e) { console.error(e); } }

// ---------- Discord alerts (the webhook URL goes in once and never comes back out) ----------
const HOOK = /^https:\/\/(ptb\.|canary\.)?(discord|discordapp)\.com\/api\/(v\d+\/)?webhooks\/\d{15,25}\/[\w-]{40,120}$/;
function alertView(on) { $('alert').hidden = false; $('alertOff').hidden = on; $('alertOn').hidden = !on; }
function alertMsg(k, bad) { const m = $('alMsg'); m.dataset.k = k || ''; m.dataset.t = k || ''; if (!k) delete m.dataset.t; m.textContent = k ? t(k) : ''; m.className = 'msg' + (bad ? ' err' : ''); }
async function loadAlert() {
  try { alertView((await arpc('commission_alert_state')).on); }
  catch (e) { $('alert').hidden = true; if (e.status !== 404) console.warn(e); } // 404: commission_alerts.sql not run yet
}
async function testResult() {
  for (let i = 0; i < 10; i++) {
    await new Promise(r => setTimeout(r, 1000));
    const s = await arpc('commission_alert_state'); if (s.test !== 'wait') return s.test;
  }
  return 'wait';
}
async function alertJob(job) {
  for (const k of ['alOn', 'alTest', 'alOff']) $(k).disabled = true;
  try { await job(); }
  catch (e) { console.error(e); alertMsg(/check constraint/.test(e.message) ? 'alBadUrl' : /slow down/.test(e.message) ? 'cmSlow' : 'cmActFail', true); }
  finally { for (const k of ['alOn', 'alTest', 'alOff']) $(k).disabled = false; }
}
$('alOn').onclick = () => alertJob(async () => {
  const url = $('hook').value.trim().replace(/[?#].*$/, '');
  if (!HOOK.test(url)) return alertMsg('alBadUrl', true);
  alertMsg('alWait'); await arpc('commission_alert_set', { p_url: url, p_lang: LANG });
  const s = await testResult();
  if (s === 'bad') { await arpc('commission_alert_set', { p_url: '' }); return alertMsg('alGone', true); }
  $('hook').value = ''; alertView(true); alertMsg(s === 'ok' ? 'alOk' : 'alSlow');
});
$('alTest').onclick = () => alertJob(async () => {
  alertMsg('alWait'); await arpc('commission_alert_test'); const s = await testResult();
  alertMsg({ ok: 'alOk', bad: 'alGoneOn' }[s] || 'alSlow', s === 'bad');
});
$('alOff').onclick = () => { if (confirm(t('alConfirmOff'))) alertJob(async () => { await arpc('commission_alert_set', { p_url: '' }); alertView(false); alertMsg(''); }); };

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
    const [{ data: w }] = await Promise.all([acall('/rest/v1/commission_works?select=id,path,caption&artist_id=eq.' + user.id + '&order=sort_no.asc,created_at.desc'), loadInbox(), loadAlert()]);
    works = w; savedOrder = w.map(x => x.id); worksView();
  } catch (e) {
    if (e.status === 401) return signedOut(t('expired'));
    console.error(e); $('state').replaceChildren(el('b', '', t('cmLoadFail')), document.createTextNode(t('loadFailSub')));
  }
}

setupLang(() => { if (mine) { profile(); worksView(); inboxView(); } });
$('login').onclick = () => Auth.login();
$('logout').onclick = async () => { await Auth.logout(); setUnread(0); signedOut(''); };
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
  const body = { display_name: $('dname').value.trim().slice(0, 30), bio: $('bio').value.trim().slice(0, 1500), method: m ? m.value : null };
  if (!body.display_name) return toast(t('cmNeed'));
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
      works.unshift(data[0]); savedOrder.unshift(data[0].id); worksView();
    } catch (err) { console.error(err); m.textContent = err.message === t('cmBadImage') ? err.message : t('cmActFail'); m.className = 'msg err'; return; }
  }
  m.textContent = '';
};
for (const b of $('avail').children) b.onclick = () => setOpen(!!b.dataset.open);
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
