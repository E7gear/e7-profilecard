'use strict';
// Commission desk: list of artists (open first) and the requests sent from this browser.
let artists = null, method = '';

function artistCard(a) {
  const box = el('a', 'cm-card'); box.href = 'artist.html?id=' + encodeURIComponent(a.user_id);
  const head = el('div', 'cm-card-head'), who = el('div', 'cm-card-who');
  who.append(el('b', '', a.display_name), el('small', 'muted', '@' + a.discord_name));
  head.append(avatar(a, 48), who, statusChip(a.open ? 'open' : 'closed'));
  head.lastChild.textContent = t(a.open ? 'cmOpen' : 'cmClosed');
  const pics = el('div', 'cm-card-pics');
  const works = a.commission_works || [];
  for (let i = 0; i < 3; i++) {
    const w = works[i], cell = el('span', 'cm-pic');
    if (w) { const img = el('img'); img.src = workUrl(w.path); img.alt = ''; img.loading = 'lazy'; cell.append(img); }
    pics.append(cell);
  }
  const tags = el('div', 'cm-card-tags'); tags.append(methodChip(a.method)); box.append(head, tags, pics);
  if (a.bio) { const p = el('p', 'cm-card-bio', a.bio.replace(/\s+/g, ' ').slice(0, 600)); box.append(p); }
  return box;
}
// The operator is not a commission artist: one slim row above the list, for bugs and questions.
function staffRow(a) {
  const box = el('a', 'cm-card cm-staff'); box.href = 'artist.html?id=' + encodeURIComponent(a.user_id);
  const who = el('div', 'cm-card-who'), top = el('div', 'cm-staff-name'); top.append(el('b', '', a.display_name), roleChip(a));
  who.append(top, el('small', 'muted', '@' + a.discord_name)); if (a.bio) who.append(el('p', 'cm-card-bio', a.bio.replace(/\s+/g, ' ').slice(0, 600)));
  const go = el('span', 'btn', t(a.open ? 'cmStaffGo' : 'cmClosed')); box.append(avatar(a, 48), who, go); return box;
}
function render() {
  if (!artists) return;
  const staff = artists.find(isStaff), list = artists.filter(a => a !== staff), shown = method ? list.filter(a => a.method === method) : list;
  $('staff').hidden = !staff; $('staff').replaceChildren(...(staff ? [staffRow(staff)] : []));
  $('count').textContent = t('cmArtistsN', { n: shown.length });
  $('list').replaceChildren(...shown.map(artistCard));
  if (!list.length) { const s = $('state'); s.replaceChildren(el('b', '', t('cmNoArtists')), document.createTextNode(t('cmNoArtistsSub'))); }
  else if (!shown.length) $('state').replaceChildren(el('b', '', t('cmNoMatchArtists')));
  else $('state').replaceChildren();
}
async function load() {
  $('state').textContent = t('loading');
  try {
    const { data } = await api('/rest/v1/commission_artists?select=user_id,display_name,discord_name,discord_id,discord_avatar,open,method,bio,commission_works(path)'
      + '&commission_works.order=sort_no.asc,created_at.desc&commission_works.limit=3&order=open.desc,updated_at.desc&limit=300');
    artists = data; render();
  } catch (e) {
    console.error(e); const s = $('state'), b = el('button', 'btn', t('retry')); b.onclick = load;
    s.replaceChildren(el('b', '', t('cmLoadFail')), document.createTextNode(t('loadFailSub')), el('br'), b);
  }
}

// Requests from this browser: show their current status (up to 10 checked).
async function mine() {
  const list = myRequests();
  $('mine').hidden = !list.length; if (!list.length) return;
  const rows = list.map(r => {
    const a = el('a', 'cm-mine-row'); a.href = 'room.html#k=' + r.token;
    const st = el('span', 'cm-status', '…');
    a.append(el('b', '', r.title), el('small', 'muted', t('cmFrom', { a: r.artist }) + ' · ' + fmtDate(r.at)), st);
    return { r, a, st };
  });
  $('mineList').replaceChildren(...rows.map(x => x.a));
  for (const x of rows.slice(0, 10)) {
    try {
      const room = await rpc('commission_room', { p_token: x.r.token, p_after: 2147483647 });
      x.st.replaceWith(statusChip(room.request.status));
    } catch (e) {
      if (/not found/.test(e.message)) { forgetRequest(x.r.token); x.a.remove(); } else x.st.remove();
    }
  }
  if (!$('mineList').children.length) $('mine').hidden = true;
}

setupLang(() => { render(); mine(); });
Auth.load();
if (Auth.s) $('studioLink').textContent = t('cmStudio'), $('studioLink').dataset.t = 'cmStudio';
for (const b of $('filter').querySelectorAll('button')) b.onclick = () => {
  method = b.dataset.m; for (const x of $('filter').querySelectorAll('button')) x.setAttribute('aria-pressed', String(x === b)); render();
};
load(); mine();
