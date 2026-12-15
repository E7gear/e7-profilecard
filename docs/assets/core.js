'use strict';
// Shared code for the gallery, upload and admin pages. DATA comes from data.js (shapes, masks, palette).
const CFG = {
  url: 'https://eadfgrdofshzaigathoe.supabase.co',
  key: 'sb_publishable_L2yOJSl2cs1zX6Z_g3jVmg_60zM4-Ee',
  table: 'profile_cards',
  tool: 'https://github.com/E7gear/e7-profilecard',
  zipKo: 'https://github.com/E7gear/e7-profilecard/releases/latest/download/E7_ProfileCard_Windows.zip',
  zipEn: 'https://github.com/E7gear/e7-profilecard/releases/latest/download/E7_ProfileCard_Windows_EN.zip',
};
const W = 378, H = 558, FIELDS = ['type', 'x', 'y', 'width', 'height', 'rotation', 'color', 'opacity'];
const OPTIONS = { maxLayers: 130, nativeShapes: true, nativeScaleDimensions: { width: 378, height: 558 }, minSizePixels: 10 };
const $ = id => document.getElementById(id);

const TXT = {
  site: ['에픽세븐 프로필 카드 갤러리', 'Epic Seven Profile Card Gallery'],
  navGallery: ['갤러리', 'Gallery'], navUpload: ['카드 올리기', 'Share a card'], navTool: ['도구 받기', 'Get the tool'],
  lead: ['다른 사람이 만든 프로필 카드를 구경하고, card.json을 받아 게임에 똑같이 만들어 보세요.',
         'Browse profile cards made by others, download the card.json and build the same card in the game.'],
  search: ['제목이나 만든 사람 검색', 'Search title or author'], newest: ['최신순', 'Newest'], oldest: ['오래된 순', 'Oldest'], popular: ['인기순 (많이 받은 순)', 'Most downloaded'],
  dlCount: ['받기 {n}', '{n} downloads'],
  empty: ['아직 공개된 카드가 없습니다. 첫 카드를 올려 주세요!', 'No cards yet. Be the first to share one!'],
  noMatch: ['검색 결과가 없습니다.', 'No matching cards.'],
  more: ['더 보기', 'Load more'], loading: ['불러오는 중…', 'Loading…'],
  loadFail: ['카드를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.', 'Could not load cards. Please try again later.'],
  shapes: ['도형', 'shapes'], texts: ['텍스트', 'texts'], by: ['만든 사람', 'by'],
  dlJson: ['card.json 받기', 'Download card.json'], copyJson: ['JSON 복사', 'Copy JSON'], copyLink: ['링크 복사', 'Copy link'],
  copied: ['복사했습니다.', 'Copied.'], play: ['자동 재생', 'Autoplay'], stop: ['멈춤', 'Stop'], close: ['닫기', 'Close'],
  howTitle: ['게임에 만들려면', 'To build it in the game'],
  how: ['card.json을 받아 도구의 내_카드 폴더에 넣고 03_place.cmd로 올리세요. 받은 카드는 editor.html에서 고칠 수도 있습니다.',
        'Download card.json, put it in the tool\'s my_cards folder and place it with 03_place.cmd. You can also edit it in editor.html.'],
  notFound: ['카드를 찾을 수 없습니다. 삭제되었거나 아직 승인 전일 수 있습니다.', 'Card not found. It may have been removed or is not approved yet.'],
  // upload
  upTitle: ['카드 올리기', 'Share a card'],
  upLead: ['editor.html이나 AI로 만든 card.json을 올려 주세요. 관리자가 확인한 뒤 갤러리에 공개됩니다.',
           'Upload a card.json made in editor.html or with AI. It appears in the gallery after review.'],
  pickFile: ['card.json 고르기', 'Choose card.json'], orPaste: ['또는 JSON 내용을 붙여 넣기', 'Or paste the JSON text'],
  check: ['확인', 'Check'], fTitle: ['카드 제목', 'Card title'], fAuthor: ['만든 사람 (닉네임)', 'Made by (nickname)'],
  fNote: ['설명 (선택)', 'Description (optional)'],
  agree: ['내가 만들었거나 공유해도 되는 카드이며, 누구나 받아서 쓸 수 있게 공개하는 데 동의합니다.',
          'I made this card or may share it, and I agree that anyone can download and use it.'],
  submit: ['올리기', 'Submit'], sending: ['보내는 중…', 'Sending…'],
  sent: ['올렸습니다! 관리자가 확인하면 갤러리에 보입니다.', 'Submitted! It will appear in the gallery after review.'],
  needCard: ['먼저 card.json을 고르거나 붙여 넣어 주세요.', 'Choose or paste a card.json first.'],
  needFields: ['제목과 닉네임을 적고 동의에 체크해 주세요.', 'Enter a title and nickname, and tick the agreement.'],
  badJson: ['JSON을 읽지 못했습니다.', 'Could not read the JSON.'],
  badFmt: ['프로필 카드 JSON 형식이 아닙니다.', 'This is not a profile card JSON.'],
  okFmt: ['형식 통과', 'Format OK'], fixed: ['범위를 벗어난 값 {n}개를 게임 허용 범위로 맞췄습니다.', '{n} out-of-range values were adjusted to the game limits.'],
  wait: ['방금 올렸습니다. 1분 뒤에 다시 올릴 수 있습니다.', 'You just submitted. Please wait a minute.'],
  full: ['승인 대기 카드가 너무 많습니다. 나중에 다시 시도해 주세요.', 'Too many cards are waiting for review. Please try later.'],
  sendFail: ['올리지 못했습니다. 잠시 후 다시 시도해 주세요.', 'Could not submit. Please try again later.'],
  rules: ['올린 카드는 관리자 승인 후 공개되며, 부적절한 카드는 공개되지 않거나 삭제될 수 있습니다. 삭제를 원하면 도구 페이지의 Issues로 알려 주세요.',
          'Cards are public after review. Inappropriate cards may be rejected or removed. To request removal, open an issue on the tool page.'],
  // admin
  adTitle: ['카드 관리', 'Card review'], login: ['GitHub로 로그인', 'Sign in with GitHub'], logout: ['로그아웃', 'Sign out'],
  notAdmin: ['관리자 계정이 아닙니다.', 'This account is not an admin.'],
  expired: ['로그인이 만료되었습니다. 다시 로그인해 주세요.', 'Session expired. Please sign in again.'],
  pending: ['승인 대기', 'Pending'], approved: ['공개 중', 'Approved'], rejected: ['거절됨', 'Rejected'],
  done: ['처리했습니다.', 'Done.'], deleted: ['삭제했습니다.', 'Deleted.'],
  edit: ['고치기', 'Edit'], saveEdit: ['저장', 'Save'], savedEdit: ['고쳤습니다.', 'Saved.'], cancel: ['취소', 'Cancel'],
  approve: ['승인', 'Approve'], reject: ['거절', 'Reject'], remove: ['삭제', 'Delete'], view: ['보기', 'View'],
  confirmDel: ['이 카드를 완전히 삭제할까요? 되돌릴 수 없습니다.', 'Delete this card permanently? This cannot be undone.'],
  nothing: ['카드가 없습니다.', 'No cards.'], actFail: ['처리하지 못했습니다. 다시 로그인한 뒤 시도해 주세요.', 'Action failed. Please sign in again and retry.'],
};
let LANG = localStorage.getItem('e7pc-lang') || ((navigator.language || '').toLowerCase().startsWith('ko') ? 'ko' : 'en');
const t = (k, vars) => { let s = (TXT[k] || [k, k])[LANG === 'en' ? 1 : 0]; for (const [a, b] of Object.entries(vars || {})) s = s.replace('{' + a + '}', b); return s; };
const shapeName = k => (DATA.shapes[LANG] || DATA.shapes.ko)[k] || k;

function applyText() {
  document.documentElement.lang = LANG;
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = t(el.dataset.t);
  for (const el of document.querySelectorAll('[data-ph]')) el.placeholder = t(el.dataset.ph);
  const b = $('lang'); if (b) b.textContent = LANG === 'en' ? '한국어' : 'English';
  const z = $('toolZip'); if (z) z.href = LANG === 'en' ? CFG.zipEn : CFG.zipKo;
}
function setupLang(onChange) {
  applyText();
  const b = $('lang');
  if (b) b.onclick = () => { LANG = LANG === 'en' ? 'ko' : 'en'; localStorage.setItem('e7pc-lang', LANG); applyText(); onChange && onChange(); };
}

// ---------- card format ----------
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const TFIELDS = ['text', 'x', 'y', 'size', 'rotation', 'color', 'opacity', 'bold'];
const TFONT = 'Roboto,"Noto Sans KR","Malgun Gothic",sans-serif';
const hangul = c => c >= '\uac00' && c <= '\ud7a3' || c >= '\u3131' && c <= '\u318e';
function textOk(s) {
  if (typeof s !== 'string' || !s.trim() || /[\u0000-\u001f\u007f-\u009f]/.test(s)) return false;
  const a = [...s]; if (a.some(c => c.codePointAt(0) > 0xffff)) return false;
  return a.length <= (a.some(hangul) && !a.every(hangul) ? 14 : 15);
}
// Game text layer, always drawn above the shapes. Returns null when it cannot be used.
function fixText(x) {
  if (!x || typeof x !== 'object' || !TFIELDS.every(k => Object.hasOwn(x, k)) || !textOk(x.text) || typeof x.color !== 'string'
    || !DATA.palette.includes(x.color.toLowerCase()) || ![x.x, x.y, x.size, x.rotation, x.opacity].every(Number.isFinite)) return null;
  let r = ((x.rotation % 360) + 360) % 360; if (r >= 359.9995) r = 0;
  const op = Math.round(clamp(x.opacity, 0.01, 1) * 100);
  return { text: x.text, x: clamp(x.x, 0, 1), y: clamp(x.y, 0, 1), size: Math.round(clamp(x.size, 20, 140)), rotation: r,
    color: x.color.toLowerCase(), opacity: op >= 100 ? 1 : op / 100, bold: x.bold === true };
}
function readCard(text) {
  let p;
  try { p = typeof text === 'string' ? JSON.parse(text.replace(/^﻿/, '')) : text; } catch { throw Error(t('badJson')); }
  if (!p || p.version !== 1 || p.application !== 'epic-seven-profile-card-studio' || !Array.isArray(p.layers) || !p.layers.length || p.layers.length > 130)
    throw Error(t('badFmt'));
  let changed = 0;
  const layers = p.layers.map((l, i) => {
    const ok = l && typeof l === 'object' && FIELDS.every(k => Object.hasOwn(l, k)) && Object.hasOwn(DATA.masks, l.type)
      && typeof l.color === 'string' && DATA.palette.includes(l.color.toLowerCase())
      && [l.x, l.y, l.width, l.height, l.rotation, l.opacity].every(Number.isFinite);
    if (!ok) throw Error(t('badFmt') + ' (#' + (i + 1) + ')');
    const o = {
      type: l.type, x: clamp(l.x, 0, 1), y: clamp(l.y, 0, 1),
      width: clamp(l.width, 10 / W, 680 / W), height: clamp(l.height, 10 / H, 1004 / H),
      rotation: ((l.rotation % 360) + 360) % 360, color: l.color.toLowerCase(), opacity: 1,
    };
    if (o.rotation >= 359.9995) o.rotation = 0;
    const op = Math.round(clamp(l.opacity, 0.01, 1) * 100); o.opacity = op >= 100 ? 1 : op / 100;
    for (const k of ['x', 'y', 'width', 'height', 'rotation', 'opacity']) if (Math.abs(o[k] - l[k]) > 1e-6) changed++;
    return o;
  });
  const ts = p.texts ?? [];
  if (!Array.isArray(ts) || ts.length > 20 || ts.length + layers.length > 130) throw Error(t('badFmt'));
  const texts = ts.map((x, i) => {
    const o = fixText(x); if (!o) throw Error(t('badFmt') + ' (T' + (i + 1) + ')');
    for (const k of ['x', 'y', 'size', 'rotation', 'opacity']) if (Math.abs(o[k] - x[k]) > 1e-6) changed++;
    return o;
  });
  const name = typeof p.sourceName === 'string' ? p.sourceName.trim().slice(0, 60) : '';
  const card = { version: 1, application: 'epic-seven-profile-card-studio', canvas: { width: 210, height: 310 }, sourceName: name || 'card', options: OPTIONS, layers };
  if (texts.length) card.texts = texts;
  return { card, changed };
}

// ---------- drawing ----------
const masks = {}, tints = new Map();
const ready = Promise.all(Object.entries(DATA.masks).map(async ([k, src]) => { const img = new Image(); img.src = src; await img.decode(); masks[k] = img; }));
function tint(type, color) {
  const key = type + color; if (tints.has(key)) return tints.get(key);
  const pic = masks[type], c = document.createElement('canvas'); c.width = pic.width; c.height = pic.height;
  const g = c.getContext('2d'); g.drawImage(pic, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = color; g.fillRect(0, 0, c.width, c.height);
  tints.set(key, c); return c;
}
function draw(canvas, card, upto) {
  const g = canvas.getContext('2d'), cw = canvas.width, ch = canvas.height, n = upto == null ? card.layers.length : upto;
  g.fillStyle = '#ebe7e8'; g.fillRect(0, 0, cw, ch);
  for (const l of card.layers.slice(0, n)) {
    g.save(); g.translate(l.x * cw, l.y * ch); g.rotate(l.rotation * Math.PI / 180); g.globalAlpha = l.opacity;
    const w = l.width * cw, h = l.height * ch; g.drawImage(tint(l.type, l.color), -w / 2, -h / 2, w, h); g.restore();
  }
  if (n < card.layers.length || !Array.isArray(card.texts)) return;
  for (const raw of card.texts.slice(0, 20)) {
    const x = fixText(raw); if (!x) continue;
    g.save(); g.translate(x.x * cw, x.y * ch); g.rotate(x.rotation * Math.PI / 180); g.globalAlpha = x.opacity; g.fillStyle = x.color;
    g.font = (x.bold ? 'bold ' : '') + (x.size * cw / W) + 'px ' + TFONT; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(x.text, 0, 0); g.restore();
  }
}
function makeCanvas(cssWidth) {
  const c = document.createElement('canvas'), r = Math.min(2, window.devicePixelRatio || 1);
  c.width = Math.round(cssWidth * r); c.height = Math.round(cssWidth * H / W * r); return c;
}

// ---------- Supabase REST ----------
async function api(path, { method = 'GET', body, token, prefer } = {}) {
  const h = { apikey: CFG.key };
  if (token) h.Authorization = 'Bearer ' + token;
  if (body !== undefined) h['Content-Type'] = 'application/json';
  if (prefer) h.Prefer = prefer;
  const r = await fetch(CFG.url + path, { method, headers: h, body: body === undefined ? undefined : JSON.stringify(body) });
  const text = await r.text();
  let data = null; try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!r.ok) { const e = Error((data && data.message) || ('HTTP ' + r.status)); e.status = r.status; throw e; }
  return { data, range: r.headers.get('content-range') };
}
const REST = '/rest/v1/' + CFG.table;

// ---------- small helpers ----------
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function fmtDate(s) { const d = new Date(s); return isNaN(d) ? '' : d.toLocaleDateString(LANG === 'en' ? 'en-US' : 'ko-KR', { year: 'numeric', month: 'short', day: 'numeric' }); }
function fileSafe(s) { return (s || 'card').replace(/[\\/:*?"<>|]+/g, '_').slice(0, 60); }
function saveJson(card, name) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(card, null, 2)], { type: 'application/json' }));
  const a = document.createElement('a'); a.href = url; a.download = fileSafe(name) + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 8000);
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return; } catch {}
  const a = document.createElement('textarea'); a.value = text; a.setAttribute('readonly', ''); a.style.position = 'fixed'; a.style.opacity = '0';
  document.body.append(a); a.select(); document.execCommand('copy'); a.remove();
}
function toast(msg) {
  let b = $('toast'); if (!b) { b = el('div', 'toast'); b.id = 'toast'; b.setAttribute('role', 'status'); document.body.append(b); }
  b.textContent = msg; b.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => b.classList.remove('on'), 1800);
}

// Counts one download per card per browser (the database only lets anyone add 1 to an approved card).
async function countDownload(row) {
  const key = 'e7pc-dl-' + row.id;
  try { if (localStorage.getItem(key)) return; localStorage.setItem(key, '1'); } catch { return; }
  try {
    const { data } = await api('/rest/v1/rpc/profile_card_download', { method: 'POST', body: { card_id: row.id } });
    if (Number.isFinite(data)) { row.downloads = data; document.dispatchEvent(new CustomEvent('card-downloads', { detail: row })); }
  } catch (e) { console.warn(e); }
}

// ---------- card detail dialog (gallery and admin) ----------
function openDetail(row, extra) {
  let d = $('detail');
  if (!d) {
    d = el('dialog', 'detail'); d.id = 'detail';
    d.innerHTML = '<div class="dwrap"><div class="dleft"><canvas id="dcan"></canvas><input id="dslide" type="range" min="1" value="1"><div class="drow"><button id="dplay" class="btn"></button><span id="dnum"></span></div></div>' +
      '<div class="dright"><h2 id="dtitle"></h2><p id="dmeta" class="muted"></p><p id="dnote" class="note"></p><div class="dbtns" id="dbtns"></div>' +
      '<h3 id="dhowT"></h3><p id="dhow" class="muted"></p><p><a id="dtool" target="_blank" rel="noopener"></a></p><div id="dextra"></div><button id="dclose" class="btn ghost"></button></div></div>';
    document.body.append(d);
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    d.addEventListener('close', () => { clearInterval(d.timer); if (location.hash.startsWith('#card=')) history.replaceState(null, '', location.pathname + location.search); });
  }
  clearInterval(d.timer);
  const card = row.card, n = card.layers.length, can = $('dcan'), r = Math.min(2, window.devicePixelRatio || 1);
  can.width = Math.round(420 * r); can.height = Math.round(420 * H / W * r);
  const slide = $('dslide'); slide.max = n; slide.value = n;
  const show = k => { draw(can, card, k); $('dnum').textContent = k + ' / ' + n; };
  slide.oninput = () => { stop(); show(+slide.value); };
  const stop = () => { clearInterval(d.timer); d.timer = null; $('dplay').textContent = t('play'); };
  $('dplay').textContent = t('play');
  $('dplay').onclick = () => {
    if (d.timer) return stop();
    let k = +slide.value >= n ? 0 : +slide.value; $('dplay').textContent = t('stop');
    d.timer = setInterval(() => { k++; slide.value = k; show(k); if (k >= n) stop(); }, 90);
  };
  $('dtitle').textContent = row.title;
  const meta = () => { $('dmeta').textContent = t('by') + ' ' + row.author + ' · ' + fmtDate(row.created_at) + ' · ' + n + ' ' + t('shapes') + (card.texts?.length ? ' · ' + card.texts.length + ' ' + t('texts') : '') + (row.downloads != null ? ' · ' + t('dlCount', { n: row.downloads }) : ''); };
  meta();
  $('dnote').textContent = row.note || ''; $('dnote').hidden = !row.note;
  const btns = $('dbtns'); btns.replaceChildren();
  const b1 = el('button', 'btn primary', t('dlJson')); b1.onclick = () => { saveJson(card, row.title); if (!extra) countDownload(row).then(meta); };
  const b2 = el('button', 'btn', t('copyJson')); b2.onclick = async () => { await copyText(JSON.stringify(card)); toast(t('copied')); if (!extra) countDownload(row).then(meta); };
  btns.append(b1, b2);
  if (!extra) {
    const b3 = el('button', 'btn', t('copyLink'));
    b3.onclick = async () => { await copyText(location.origin + location.pathname + '#card=' + row.id); toast(t('copied')); };
    btns.append(b3);
  }
  $('dhowT').textContent = t('howTitle'); $('dhow').textContent = t('how');
  $('dtool').textContent = t('navTool') + ' →'; $('dtool').href = CFG.tool;
  $('dclose').textContent = t('close'); $('dclose').onclick = () => d.close();
  const ex = $('dextra'); ex.replaceChildren(); if (extra) ex.append(extra);
  show(n);
  if (!d.open) d.showModal();
}

// Visitor count: one cookieless GoatCounter image hit (dashboard https://e7gear.goatcounter.com).
// Path only (no ?card= query), referrer reduced to its origin, live site only, admin page not counted.
(function countVisit() {
  if (location.hostname !== 'e7gear.github.io' || /admin\.html$/.test(location.pathname)) return;
  try {
    const p = new URLSearchParams({ p: location.pathname, t: document.title || '' });
    try { const r = new URL(document.referrer); if (r.hostname !== location.hostname) p.set('r', r.origin); } catch { /* no referrer */ }
    if (screen && screen.width) p.set('s', String(screen.width));
    p.set('rnd', String(Math.random()).slice(2, 10));
    const img = new Image(); img.referrerPolicy = 'no-referrer';
    img.src = 'https://e7gear.goatcounter.com/count?' + p;
  } catch { /* counting must never break the page */ }
})();
