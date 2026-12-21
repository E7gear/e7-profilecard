'use strict';
// Request room. Requester: room.html#k=<secret token>. Artist: room.html?id=<request id> while signed in with Discord.
const TOKEN = new URLSearchParams(location.hash.slice(1)).get('k') || '';
const RID = new URLSearchParams(location.search).get('id') || '';
let room = null, lastId = 0, timer = 0, busy = false;
const files = new Map(); // file id -> data URL
const who = () => TOKEN ? { p_token: TOKEN } : { p_id: RID };
const call = (name, body) => TOKEN ? rpc(name, { ...body, ...who() }) : arpc(name, { ...body, ...who() });

function fail(e) {
  const st = $('state'); $('page').hidden = true; clearTimeout(timer);
  if (/not found/.test(e.message || '')) { if (TOKEN) forgetRequest(TOKEN); st.replaceChildren(el('b', '', t('cmRoomGone')), document.createTextNode(t('cmRoomGoneSub'))); }
  else if (e.status === 401) loginPrompt();
  else { console.error(e); const b = el('button', 'btn', t('retry')); b.onclick = () => { st.textContent = t('loading'); poll(true); }; st.replaceChildren(el('b', '', t('cmLoadFail')), document.createTextNode(t('loadFailSub')), el('br'), b); }
}
function loginPrompt() {
  const b = el('button', 'btn primary', t('cmLoginDiscord')); b.onclick = () => Auth.login();
  $('state').replaceChildren(el('b', '', t('cmRoom')), document.createTextNode(t('cmNeedDiscord')), el('br'), b);
}
async function fileData(id) {
  if (!files.has(id)) files.set(id, call('commission_file', { p_file: id }).catch(e => { files.delete(id); throw e; }));
  return files.get(id);
}
function imageBox(id, cls) {
  const b = el('button', cls || 'cm-thumb'); b.type = 'button'; b.setAttribute('aria-label', t('cmImgOpen'));
  const img = el('img'); img.alt = ''; b.append(img);
  fileData(id).then(src => { img.src = src; b.onclick = () => viewImage(src); }).catch(e => { console.warn(e); b.textContent = t('cmImgLoad'); b.onclick = () => { b.replaceWith(imageBox(id, cls)); }; });
  return b;
}

function header() {
  const r = room.request, a = room.artist; staffTexts(a);
  document.title = r.title + ' · ' + t('cmRoom') + ' · Profile Card Gallery';
  $('rtitle').textContent = r.title;
  const meta = $('rmeta'); meta.replaceChildren(statusChip(r.status));
  const to = el('a', 'cm-to', a.display_name); to.href = 'artist.html?id=' + encodeURIComponent(a.id);
  meta.append(to, badge(a), roleChip(a), el('span', 'muted', t('cmBy', { n: r.requester_name }) + ' · ' + fmtDate(r.created_at)));
  linkify($('rbody'), r.body);
  $('private').hidden = room.role !== 'requester';
  $('back').hidden = room.role !== 'artist';
  const acts = $('acts'); acts.replaceChildren();
  const act = (k, s, cls) => {
    const b = el('button', 'btn ' + (cls || ''), t(k)); b.type = 'button';
    b.onclick = async () => {
      if (!confirm(t('cmConfirm_' + s))) return;
      b.disabled = true;
      try { await call('commission_set_status', { p_status: s }); await poll(true); toast(t('done')); }
      catch (e) { console.error(e); toast(t('cmActFail')); b.disabled = false; }
    };
    acts.append(b);
  };
  if (room.role === 'artist' && r.status === 'pending') { act('cmAccept', 'accepted', 'primary'); act('cmDecline', 'declined', 'danger'); }
  if (room.role === 'artist' && r.status === 'accepted') { act('cmDone', 'done', 'primary'); act('cmCancel', 'cancelled', 'danger'); }
  if (room.role === 'requester' && (r.status === 'pending' || r.status === 'accepted')) act('cmCancel', 'cancelled', 'danger');
  const open = r.status === 'accepted';
  $('compose').hidden = !open;
  $('chatNote').textContent = open ? '' : r.status === 'pending' ? t(room.role === 'artist' ? 'cmChatPendingArtist' : 'cmChatPending') : t('cmChatClosed');
  $('chatNote').hidden = open;
}
function refsView() {
  $('refsH').hidden = !room.refs.length;
  if ($('refs').dataset.n !== String(room.refs.length)) { $('refs').dataset.n = room.refs.length; $('refs').replaceChildren(...room.refs.map(id => imageBox(id))); }
}
function bubble(m) {
  if (m.sender === 'system') return el('div', 'cm-sys', t('sys_' + m.body) + ' · ' + fmtTime(m.at));
  const mine = m.sender === room.role, box = el('div', 'cm-msg' + (mine ? ' mine' : ''));
  const label = mine ? t('cmMe') : m.sender === 'artist' ? room.artist.display_name : room.request.requester_name;
  box.append(el('small', 'cm-msg-who', label + ' · ' + fmtTime(m.at)));
  if (m.body) box.append(linkify(el('div', 'cm-msg-text'), m.body));
  if (m.file) box.append(imageBox(m.file, 'cm-msg-img'));
  return box;
}
function addMessages(list) {
  const box = $('msgs'), near = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
  if (list.length && box.querySelector('.cm-empty')) box.replaceChildren();
  for (const m of list) { box.append(bubble(m)); lastId = Math.max(lastId, m.id); }
  if (!box.children.length) box.append(el('p', 'muted cm-empty', t('cmNoMsg')));
  if (list.length && (near || list.some(m => m.sender === room.role))) box.scrollTop = box.scrollHeight;
}
async function poll(now) {
  clearTimeout(timer);
  if (document.hidden && !TOKEN && room) return; // artist: opening it marks it read, so wait until the tab is looked at again
  if (busy) { timer = setTimeout(poll, 1000); return; }
  busy = true;
  try {
    const first = !room, next = await call('commission_room', { p_after: lastId });
    room = { ...next, messages: undefined };
    if (first) {
      $('state').replaceChildren(); $('page').hidden = false;
      if (TOKEN && !myRequests().some(x => x.token === TOKEN)) rememberRequest({ token: TOKEN, title: room.request.title, artist: room.artist.display_name, at: room.request.created_at });
    }
    header(); refsView(); addMessages(next.messages); if (first && !TOKEN) checkUnread();
  } catch (e) { busy = false; return fail(e); }
  busy = false;
  const live = room.request.status === 'accepted' || room.request.status === 'pending';
  timer = setTimeout(poll, document.hidden || !live ? 30000 : 4000);
}
async function sendMsg(body, image) {
  $('send').disabled = $('attach').disabled = true;
  try {
    await call('commission_send', { p_body: body, p_image: image || null });
    if (!image) $('text').value = '';
    await poll(true);
  } catch (e) {
    console.error(e); toast(/slow down/.test(e.message) ? t('cmSlow') : t('cmMsgFail'));
    if (/chat closed/.test(e.message)) poll(true);
  } finally { $('send').disabled = $('attach').disabled = false; $('text').focus(); }
}

setupLang(() => { if (room) { header(); $('msgs').replaceChildren(); const keep = lastId; lastId = 0; poll(true).then(() => { lastId = Math.max(lastId, keep); }); } });
Auth.load();
$('send').onclick = () => { const v = $('text').value.trim(); if (v) sendMsg(v); };
$('text').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('send').click(); } });
$('attach').onclick = () => $('img').click();
$('img').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try { const data = await blobToData(await shrink(f, 1600, 800000)); await sendMsg('', data); } catch (err) { toast(err.message); }
};
$('copyLink').onclick = async () => { await copyText(location.href); toast(t('copied')); };
document.addEventListener('visibilitychange', () => { if (!document.hidden && room) poll(true); });
if (!TOKEN && !/^[0-9a-f-]{36}$/.test(RID)) fail(Error('not found'));
else if (!TOKEN && !Auth.s) loginPrompt();
else { $('state').textContent = t('loading'); poll(true); }
