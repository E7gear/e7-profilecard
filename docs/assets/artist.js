'use strict';
// One artist's page: Discord-verified badge, bio, works, and the request form (no sign-in for requesters).
// contact.html is the same page for the operator's account; the old address of that account leads there.
const CONTACT = 'contact' in document.body.dataset, ID = CONTACT ? STAFF : new URLSearchParams(location.search).get('id') || '';
if (!CONTACT && ID === STAFF) location.replace('contact.html');
let artist = null, works = [], refs = [], sent = null;

function msg(text, kind) { $('rmsg').textContent = text || ''; $('rmsg').className = 'msg' + (kind ? ' ' + kind : ''); }
function show() {
  const a = artist; if (!a) return;
  staffTexts(a);
  document.title = (CONTACT ? t('navContact') : a.display_name + ' · ' + t('navCommission')) + ' · Profile Card Gallery';
  $('ava').replaceChildren(avatar(a, 96));
  $('name').textContent = a.display_name;
  const chip = statusChip(a.open ? 'open' : 'closed'); chip.textContent = t(a.open ? 'cmOpen' : 'cmClosed');
  $('meta').replaceChildren(badge(a, true), roleChip(a), chip);
  linkify($('bio'), a.bio); $('bioSec').hidden = !a.bio;
  $('works').replaceChildren(...works.map(w => {
    const b = el('button', 'cm-work'); b.type = 'button';
    const img = el('img'); img.src = workUrl(w.path); img.alt = w.caption || ''; img.loading = 'lazy'; b.append(img);
    b.onclick = () => viewImage(workUrl(w.path));
    return b;
  }));
  $('works').parentElement.hidden = CONTACT; // the contact page is only for inquiries
  if (!works.length) $('works').replaceChildren(el('p', 'muted', t('cmNoWorks')));
  $('closedNote').hidden = a.open || !!sent; $('form').hidden = !a.open || !!sent; $('sent').hidden = !sent;
  thumbs();
}
function thumbs() {
  $('rthumbs').replaceChildren(...refs.map((r, i) => {
    const box = el('div', 'cm-thumb'), img = el('img'); img.src = r.url; img.alt = '';
    const x = el('button', 'cm-thumb-x', '×'); x.type = 'button'; x.setAttribute('aria-label', t('cmRemoveImage'));
    x.onclick = () => { URL.revokeObjectURL(r.url); refs.splice(i, 1); thumbs(); };
    box.append(img, x); return box;
  }));
  $('rpick').disabled = refs.length >= 4;
}
async function addFiles(files) {
  msg('');
  for (const f of files) {
    if (refs.length >= 4) { msg(t('cmMax4'), 'err'); break; }
    try { const blob = await shrink(f, 1600, 800000); refs.push({ blob, url: URL.createObjectURL(blob) }); }
    catch (e) { msg(e.message, 'err'); }
  }
  thumbs();
}
async function send() {
  const name = $('rname').value.trim(), title = $('rtitle').value.trim(), body = $('rbody').value.trim();
  if (!name || !title || !body || !$('ragree').checked) return msg(t('cmNeed'), 'err');
  if ($('website').value) return msg(t('cmSentTitle'), 'ok'); // bot trap
  const last = +localStorage.getItem('e7pc-last-request') || 0;
  if (Date.now() - last < 60000) return msg(t('cmWait'), 'err');
  $('rsend').disabled = true; msg(t('cmSending'));
  try {
    const images = await Promise.all(refs.map(r => blobToData(r.blob)));
    const res = await rpc('commission_new', { p_artist: artist.user_id, p_name: name.slice(0, 30), p_title: title.slice(0, 60), p_body: body.slice(0, 2000), p_images: images });
    localStorage.setItem('e7pc-last-request', String(Date.now()));
    localStorage.setItem('e7pc-author', name);
    rememberRequest({ token: res.token, title: title.slice(0, 60), artist: artist.display_name, to: artist.user_id, at: new Date().toISOString() });
    sent = res; $('slink').value = roomLink(res.token); $('sopen').href = 'room.html#k=' + res.token;
    refs.forEach(r => URL.revokeObjectURL(r.url)); refs = [];
    $('rtitle').value = ''; $('rbody').value = ''; $('ragree').checked = false; msg('');
    show(); if (CONTACT) showMine(true); $('sent').scrollIntoView({ block: 'nearest' }); $('slink').select();
  } catch (e) {
    console.error(e);
    const m = e.message || '';
    msg(/queue full/.test(m) ? t('cmFull') : /busy/.test(m) ? t('cmBusy') : /artist closed/.test(m) ? t('cmArtistClosed') : t('cmSendFail'), 'err');
  } finally { $('rsend').disabled = false; }
}
async function load() {
  const st = $('state'); st.textContent = t('loading');
  try {
    if (!/^[0-9a-f-]{36}$/.test(ID)) throw Object.assign(Error('bad id'), { status: 404 });
    const [{ data: a }, { data: w }] = await Promise.all([
      api('/rest/v1/commission_artists?select=user_id,display_name,discord_name,discord_id,discord_avatar,open,method,bio&user_id=eq.' + ID),
      api('/rest/v1/commission_works?select=id,path,caption&artist_id=eq.' + ID + '&order=sort_no.asc,created_at.desc'),
    ]);
    if (!a.length) throw Object.assign(Error('missing'), { status: 404 });
    artist = a[0]; works = w; st.replaceChildren(); $('page').hidden = false; show();
  } catch (e) {
    if (e.status === 404) st.replaceChildren(el('b', '', t('cmNotFound')), document.createTextNode(t('cmNotFoundSub')));
    else { console.error(e); const b = el('button', 'btn', t('retry')); b.onclick = load; st.replaceChildren(el('b', '', t('cmLoadFail')), document.createTextNode(t('loadFailSub')), el('br'), b); }
  }
}

if (CONTACT) staffTexts({ id: STAFF });
setupLang(() => { show(); if (CONTACT) showMine(true); });
$('rname').value = localStorage.getItem('e7pc-author') || '';
$('rpick').onclick = () => $('rfile').click();
$('rfile').onchange = async e => { const f = [...e.target.files]; e.target.value = ''; await addFiles(f); };
$('rsend').onclick = send;
$('scopy').onclick = async () => { await copyText($('slink').value); toast(t('copied')); };
for (const ev of ['dragover', 'drop']) $('form').addEventListener(ev, e => {
  if (!e.dataTransfer || ![...e.dataTransfer.types].includes('Files')) return;
  e.preventDefault(); if (ev === 'drop') addFiles([...e.dataTransfer.files]);
});
load(); if (CONTACT) showMine(true);
