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
function render() {
  if (!artists) return;
  const shown = method ? artists.filter(a => a.method === method) : artists;
  $('count').textContent = t('cmArtistsN', { n: shown.length });
  $('list').replaceChildren(...shown.map(artistCard));
  if (!artists.length) { const s = $('state'); s.replaceChildren(el('b', '', t('cmNoArtists')), document.createTextNode(t('cmNoArtistsSub'))); }
  else if (!shown.length) $('state').replaceChildren(el('b', '', t('cmNoMatchArtists')));
  else $('state').replaceChildren();
}
async function load() {
  $('state').textContent = t('loading');
  try {
    const { data } = await api('/rest/v1/commission_artists?select=user_id,display_name,discord_name,discord_id,discord_avatar,open,method,bio,commission_works(path)'
      + '&commission_works.order=sort_no.asc,created_at.desc&commission_works.limit=3&order=open.desc,updated_at.desc&limit=300');
    artists = data.filter(a => !isStaff(a)); render(); // the operator has the contact page instead
  } catch (e) {
    console.error(e); const s = $('state'), b = el('button', 'btn', t('retry')); b.onclick = load;
    s.replaceChildren(el('b', '', t('cmLoadFail')), document.createTextNode(t('loadFailSub')), el('br'), b);
  }
}

setupLang(() => { render(); showMine(false); });
Auth.load();
if (Auth.s) $('studioLink').textContent = t('cmStudio'), $('studioLink').dataset.t = 'cmStudio';
for (const b of $('filter').querySelectorAll('button')) b.onclick = () => {
  method = b.dataset.m; for (const x of $('filter').querySelectorAll('button')) x.setAttribute('aria-pressed', String(x === b)); render();
};
load(); showMine(false);
