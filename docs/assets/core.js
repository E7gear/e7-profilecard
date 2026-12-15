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
  unofficial: ['비공식 팬 프로젝트입니다. Epic Seven © Smilegate / Super Creative.', 'Unofficial fan project. Epic Seven © Smilegate / Super Creative.'],
  navGallery: ['작품', 'Works'], navUpload: ['작품 등록', 'Submit'], navGuide: ['제작 안내', 'How it works'],
  navTool: ['Windows 도구 내려받기', 'Download the Windows tool'], navToolRest: [' 도구 내려받기', ' tool'],
  mainMenu: ['주 메뉴', 'Main menu'], menu: ['메뉴 열기', 'Open menu'], filter: ['필터', 'Filters'], order: ['정렬', 'Sort'],
  themeOn: ['야간 모드 켜기', 'Turn on night mode'], themeOff: ['야간 모드 끄기', 'Turn off night mode'],
  heroTitle: ['도형으로 그린 초상', 'Portraits drawn in shapes'],
  lead: ['백서른 개의 도형이 한 겹씩 쌓여 한 장의 초상이 됩니다. 에픽세븐 프로필 카드의 설계를 모으고 나누는 아카이브입니다. 마음에 드는 작품은 설계 그대로 내 프로필에 옮길 수 있습니다.',
         'One hundred and thirty shapes, laid one over another, become a single portrait. An archive for collecting and sharing Epic Seven profile card designs — any work here can be carried, exactly as designed, into your own profile.'],
  seeWorks: ['작품 보기', 'View works'], featured: ['가장 많이 받은 작품', 'Most downloaded'],
  works: ['작품', 'Works'], count: ['{n}점', 'Works: {n}'],
  search: ['작품명, 작가', 'Title or artist'], fAll: ['전체', 'All'], fText: ['텍스트 레이어', 'Text layers'], fSmall: ['100겹 이하', '100 layers or fewer'],
  newest: ['최근 등록순', 'Newest'], oldest: ['오래된 순', 'Oldest'], popular: ['많이 받은 순', 'Most downloaded'],
  layersN: ['{n}겹', '{n} layers'], dlCount: ['{n}회 받음', 'Downloads: {n}'],
  empty: ['아직 공개된 작품이 없습니다', 'No works yet'], emptySub: ['첫 작품을 등록해 주세요.', 'Be the first to submit one.'],
  noMatch: ['검색 결과가 없습니다', 'No matching works'], noMatchSub: ['다른 작품명이나 작가 이름으로 찾아보세요.', 'Try another title or artist.'],
  more: ['작품 더 불러오기', 'Load more works'], loading: ['불러오는 중…', 'Loading…'],
  loadFail: ['작품을 불러오지 못했습니다', 'Could not load the works'], loadFailSub: ['잠시 뒤 다시 시도해 주세요.', 'Please try again in a moment.'], retry: ['다시 시도', 'Try again'],
  procTitle: ['한 장의 카드가 완성되기까지', 'From design to profile card'],
  p1t: ['도구 내려받기', 'Get the tool'], p1: ['압축을 풀고 실행합니다. 별도의 설치 과정은 없습니다.', 'Unzip and run. Nothing to install.'],
  p2t: ['설계와 편집', 'Design and edit'], p2: ['원화를 바탕으로 설계안을 만들고, 편집기에서 레이어 단위로 다듬습니다.', 'Draft a design from the artwork, then refine it layer by layer in the editor.'],
  p3t: ['게임에 배치', 'Place in the game'], p3: ['설계 순서대로 도형을 게임 편집 화면에 자동으로 배치합니다.', 'The tool places each shape on the in-game editor in design order.'],
  shapes: ['도형', 'shapes'], texts: ['텍스트', 'texts'], by: ['작가', 'by'], registered: ['{d} 등록', 'Added {d}'],
  statLayers: ['레이어', 'Layers'], statKinds: ['도형 종류', 'Shape kinds'], statDl: ['받은 수', 'Downloads'], statTexts: ['텍스트', 'Texts'],
  colors: ['사용한 색', 'Colors used'],
  dlJson: ['설계 파일 받기', 'Download design'], copyJson: ['설계 복사', 'Copy design'], copyLink: ['링크 복사', 'Copy link'],
  copied: ['복사했습니다.', 'Copied.'], play: ['쌓아 보기', 'Play'], stop: ['멈춤', 'Pause'], close: ['닫기', 'Close'],
  layer: ['레이어', 'Layer'], layerOrder: ['맨 아래부터 쌓는 순서', 'Stacked from the bottom'],
  layerInfo: ['{s} · 팔레트 {r}행 {c}열', '{s} · palette row {r}, column {c}'],
  layerNums: ['중심 {x}, {y} · {w} × {h} · 회전 {a}° · 불투명도 {o}%', 'center {x}, {y} · {w} × {h} · {a}° · opacity {o}%'],
  textsTop: ['마지막에 텍스트 {n}개가 맨 위에 올라갑니다.', '{n} text layers go on top at the end.'],
  howTitle: ['게임에 옮기는 방법', 'Building it in the game'],
  how: ['설계 파일을 받아 Windows 도구의 내_카드 폴더에 넣고 03_place.cmd로 올리세요. 받은 설계는 editor.html에서 고칠 수도 있습니다. 직접 따라 그릴 때는 레이어 1부터 도형과 색을 고른 뒤 불투명도, 각도, 크기, 중심 순으로 맞추세요. 좌표는 카드 왼쪽 위가 기준입니다.',
        'Download the design, put it in the Windows tool\'s my_cards folder and place it with 03_place.cmd. You can also edit it in editor.html. To copy it by hand, go from layer 1: pick the shape and color, then set opacity, angle, size and center. Coordinates start at the card\'s top left.'],
  toolLink: ['Windows 도구 받기 →', 'Get the Windows tool →'],
  notFound: ['작품을 찾을 수 없습니다. 내려갔거나 아직 확인 전일 수 있습니다.', 'Work not found. It may have been removed or is not reviewed yet.'],
  // upload
  upTitle: ['작품 등록', 'Submit a work'],
  upLead: ['편집기나 GPT로 만든 설계 파일(card.json)을 올려 주세요. 관리자가 확인한 뒤 갤러리에 공개됩니다.',
           'Upload a design file (card.json) made in the editor or with GPT. It appears in the gallery after review.'],
  st1: ['1 설계 파일', '1 Design file'], st2: ['2 작품 정보', '2 Details'], st3: ['3 확인 요청', '3 Send for review'],
  pickFile: ['설계 파일 고르기', 'Choose design file'], dropHint: ['파일을 이 창에 끌어다 놓아도 됩니다.', 'Or drop the file anywhere on this page.'],
  orPaste: ['또는 설계 내용(JSON) 붙여 넣기', 'Or paste the design JSON'],
  check: ['검사', 'Check'], fTitle: ['작품명', 'Title'], fAuthor: ['작가 이름', 'Artist name'],
  fNote: ['작품 소개 (선택)', 'About this work (optional)'],
  agree: ['직접 만들었거나 공유해도 되는 설계이며, 공개된 작품을 누구나 내려받아 쓸 수 있다는 데 동의합니다.',
          'I made this design or may share it, and I agree that anyone can download and use it once published.'],
  submit: ['확인 요청 보내기', 'Send for review'], sending: ['보내는 중…', 'Sending…'],
  sent: ['확인 요청을 보냈습니다. 관리자가 확인하면 갤러리에 공개됩니다.', 'Sent! It will appear in the gallery after review.'],
  needCard: ['먼저 설계 파일을 고르거나 붙여 넣어 주세요.', 'Choose or paste a design file first.'],
  needFields: ['작품명과 작가 이름을 적고 동의에 체크해 주세요.', 'Enter a title and artist name, and tick the agreement.'],
  badJson: ['JSON을 읽지 못했습니다.', 'Could not read the JSON.'],
  badFmt: ['프로필 카드 설계 형식이 아닙니다.', 'This is not a profile card design.'],
  okFmt: ['설계 형식 통과', 'Design format OK'], okLayers: ['레이어 {n} / 130', '{n} / 130 layers'], okColors: ['게임 26색만 사용', 'Only the 26 game colors'],
  textN: ['텍스트 레이어 {n}개', '{n} text layers'], noText: ['텍스트 레이어 없음', 'No text layers'],
  fixed: ['범위를 벗어난 값 {n}개를 게임 허용 범위로 맞췄습니다.', '{n} out-of-range values were adjusted to the game limits.'],
  wait: ['방금 보냈습니다. 1분 뒤에 다시 보낼 수 있습니다.', 'You just sent one. Please wait a minute.'],
  full: ['확인을 기다리는 작품이 너무 많습니다. 나중에 다시 시도해 주세요.', 'Too many works are waiting for review. Please try later.'],
  sendFail: ['보내지 못했습니다. 잠시 뒤 다시 시도해 주세요.', 'Could not send. Please try again later.'],
  rules: ['등록한 작품은 관리자 확인 뒤 공개되며, 부적절한 작품은 공개되지 않거나 내려갈 수 있습니다. 내리기를 원하면 GitHub Issues로 알려 주세요.',
          'Works go public after review. Inappropriate works may be rejected or removed. To request removal, open a GitHub issue.'],
  // admin
  adTitle: ['작품 확인', 'Review'], adminBadge: ['관리자', 'Admin'], login: ['GitHub로 로그인', 'Sign in with GitHub'], logout: ['로그아웃', 'Sign out'],
  notAdmin: ['관리자 계정이 아닙니다.', 'This account is not an admin.'],
  expired: ['로그인이 만료되었습니다. 다시 로그인해 주세요.', 'Session expired. Please sign in again.'],
  pending: ['대기', 'Pending'], approved: ['공개', 'Published'], rejected: ['반려', 'Rejected'],
  done: ['처리했습니다.', 'Done.'], deleted: ['삭제했습니다.', 'Deleted.'],
  edit: ['고치기', 'Edit'], saveEdit: ['저장', 'Save'], savedEdit: ['고쳤습니다.', 'Saved.'], cancel: ['취소', 'Cancel'],
  approve: ['공개 승인', 'Approve'], reject: ['반려', 'Reject'], remove: ['삭제', 'Delete'], view: ['보기', 'View'],
  confirmDel: ['이 작품을 완전히 삭제할까요? 되돌릴 수 없습니다.', 'Delete this work permanently? This cannot be undone.'],
  nothing: ['작품이 없습니다.', 'No works.'], actFail: ['처리하지 못했습니다. 다시 로그인한 뒤 시도해 주세요.', 'Action failed. Please sign in again and retry.'],
};
let LANG = localStorage.getItem('e7pc-lang') || ((navigator.language || '').toLowerCase().startsWith('ko') ? 'ko' : 'en');
const t = (k, vars) => { let s = (TXT[k] || [k, k])[LANG === 'en' ? 1 : 0]; for (const [a, b] of Object.entries(vars || {})) s = s.replace('{' + a + '}', b); return s; };
const shapeName = k => (DATA.shapes[LANG] || DATA.shapes.ko)[k] || k;

function applyText() {
  document.documentElement.lang = LANG;
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = t(el.dataset.t);
  for (const el of document.querySelectorAll('[data-ph]')) el.placeholder = t(el.dataset.ph);
  for (const el of document.querySelectorAll('[data-aria]')) el.setAttribute('aria-label', t(el.dataset.aria));
  for (const b of document.querySelectorAll('#lang,.lang2')) b.textContent = LANG === 'en' ? '한국어' : 'English';
  for (const z of document.querySelectorAll('#toolZip,.toolZip2')) z.href = LANG === 'en' ? CFG.zipEn : CFG.zipKo;
  themeLabel();
}
function themeLabel() {
  const b = $('theme'); if (!b) return;
  const k = document.documentElement.dataset.theme === 'dark' ? 'themeOff' : 'themeOn';
  b.setAttribute('aria-label', t(k)); b.title = t(k);
}
function setupLang(onChange) {
  applyText();
  for (const b of document.querySelectorAll('#lang,.lang2')) b.onclick = () => { LANG = LANG === 'en' ? 'ko' : 'en'; localStorage.setItem('e7pc-lang', LANG); applyText(); onChange && onChange(); };
  const th = $('theme');
  if (th) th.onclick = () => {
    const n = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = n; try { localStorage.setItem('e7pc-theme', n); } catch {}
    themeLabel();
  };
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
const PLAY_SVG = '<svg class="play" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg><svg class="pause" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
// Dashed box around the layer that was just placed, rotated with it.
function markLayer(canvas, l) {
  const g = canvas.getContext('2d'), cw = canvas.width, ch = canvas.height, r = cw / 440;
  g.save(); g.translate(l.x * cw, l.y * ch); g.rotate(l.rotation * Math.PI / 180);
  const w = l.width * cw + 6 * r, h = l.height * ch + 6 * r;
  g.lineWidth = 2 * r; g.setLineDash([6 * r, 4 * r]);
  g.strokeStyle = '#fff'; g.strokeRect(-w / 2, -h / 2, w, h);
  g.lineDashOffset = 5 * r; g.strokeStyle = '#933c4a'; g.strokeRect(-w / 2, -h / 2, w, h);
  g.restore();
}
function openDetail(row, extra) {
  let d = $('detail');
  if (!d) {
    d = el('dialog', 'detail'); d.id = 'detail';
    d.setAttribute('aria-labelledby', 'dtitle');
    d.innerHTML = '<div class="dwrap"><div class="dleft"><canvas id="dcan"></canvas>' +
      '<div class="player"><button id="dplay" type="button" aria-pressed="false">' + PLAY_SVG + '</button>' +
      '<label><span id="dlayerL"></span><input id="dslide" type="range" min="1" value="1"></label><output id="dnum"></output></div></div>' +
      '<div class="dright"><div class="dtop"><div><div class="eyebrow">Profile Card</div><h2 id="dtitle"></h2><p id="dmeta" class="muted"></p></div>' +
      '<button id="dclose" class="icon-btn" type="button"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
      '<p id="dnote" class="note"></p>' +
      '<dl class="stats"><div><dt id="dsLt"></dt><dd id="dsL"></dd></div><div><dt id="dsKt"></dt><dd id="dsK"></dd></div><div><dt id="dsDt"></dt><dd id="dsD"></dd></div></dl>' +
      '<div><div class="colors-head"><span id="dcolT"></span><span id="dcolN"></span></div><ul class="colors" id="dcols"></ul></div>' +
      '<div class="dbtns" id="dbtns"></div>' +
      '<section class="panel" aria-labelledby="dlh"><div class="lhead"><h3 id="dlh"></h3><span id="dlo"></span></div>' +
      '<div class="lbody"><canvas id="dlic" width="88" height="88"></canvas><div><div id="dln"></div><small id="dlv"></small></div></div></section>' +
      '<details class="how"><summary id="dhowT"></summary><p id="dhow"></p><p><a id="dtool" target="_blank" rel="noopener"></a></p></details>' +
      '<div id="dextra"></div></div></div>';
    document.body.append(d);
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    d.addEventListener('close', () => { clearInterval(d.timer); if (location.hash.startsWith('#card=')) history.replaceState(null, '', location.pathname + location.search); });
  }
  clearInterval(d.timer); d.timer = null;
  const card = row.card, n = card.layers.length, can = $('dcan'), r = Math.min(2, window.devicePixelRatio || 1);
  can.width = Math.round(440 * r); can.height = Math.round(440 * H / W * r);
  const slide = $('dslide'); slide.max = n; slide.value = n;
  const icon = $('dlic');
  const info = k => {
    const l = card.layers[k - 1], pi = DATA.palette.indexOf(l.color);
    $('dlh').textContent = t('layer') + ' ' + k;
    $('dln').textContent = t('layerInfo', { s: shapeName(l.type), r: Math.floor(pi / 7) + 1, c: pi % 7 + 1 });
    $('dlv').textContent = t('layerNums', { x: Math.round(l.x * W), y: Math.round(l.y * H), w: Math.round(l.width * W), h: Math.round(l.height * H), a: +l.rotation.toFixed(1), o: Math.round(l.opacity * 100) })
      + (k === n && card.texts?.length ? ' · ' + t('textsTop', { n: card.texts.length }) : '');
    const g = icon.getContext('2d'); g.clearRect(0, 0, 88, 88);
    const s = 60 / Math.max(l.width * W, l.height * H);
    const w = l.width * W * s, h = l.height * H * s;
    g.globalAlpha = Math.max(l.opacity, .35); g.drawImage(tint(l.type, l.color), 44 - w / 2, 44 - h / 2, w, h); g.globalAlpha = 1;
  };
  const show = (k, mark) => {
    draw(can, card, k); if (mark && k > 0) markLayer(can, card.layers[k - 1]);
    $('dnum').innerHTML = ''; $('dnum').append(String(k), el('span', '', ' / ' + n));
    slide.setAttribute('aria-valuetext', k + ' / ' + n);
    if (k > 0) info(k);
  };
  const stop = () => { clearInterval(d.timer); d.timer = null; $('dplay').setAttribute('aria-pressed', 'false'); $('dplay').setAttribute('aria-label', t('play')); };
  slide.oninput = () => { stop(); show(+slide.value, true); };
  stop();
  $('dplay').onclick = () => {
    if (d.timer) return stop();
    let k = +slide.value >= n ? 0 : +slide.value;
    $('dplay').setAttribute('aria-pressed', 'true'); $('dplay').setAttribute('aria-label', t('stop'));
    d.timer = setInterval(() => { k++; slide.value = k; show(k, k < n); if (k >= n) stop(); }, 80);
  };
  $('dlayerL').textContent = t('layer');
  $('dtitle').textContent = row.title;
  const meta = () => {
    $('dmeta').textContent = row.author + ' · ' + t('registered', { d: fmtDate(row.created_at) });
    $('dsD').textContent = row.downloads != null ? String(row.downloads) : '–';
  };
  meta();
  $('dsLt').textContent = t('statLayers'); $('dsL').textContent = n + (card.texts?.length ? ' + ' + card.texts.length : '');
  $('dsKt').textContent = t('statKinds'); $('dsK').textContent = String(new Set(card.layers.map(l => l.type)).size);
  $('dsDt').textContent = t('statDl');
  const used = DATA.palette.filter(c => card.layers.some(l => l.color === c) || (card.texts || []).some(x => (x.color || '').toLowerCase() === c));
  $('dcolT').textContent = t('colors'); $('dcolN').textContent = used.length + ' / ' + DATA.palette.length;
  $('dcols').replaceChildren(...used.map(c => { const li = el('li'); li.style.background = c; li.title = c; return li; }));
  $('dnote').textContent = row.note || ''; $('dnote').hidden = !row.note;
  $('dlo').textContent = t('layerOrder');
  const btns = $('dbtns'); btns.replaceChildren();
  const b1 = el('button', 'btn primary big', t('dlJson')); b1.type = 'button';
  b1.onclick = () => { saveJson(card, row.title); if (!extra) countDownload(row).then(meta); };
  const b2 = el('button', 'btn big', t('copyJson')); b2.type = 'button';
  b2.onclick = async () => { await copyText(JSON.stringify(card)); toast(t('copied')); if (!extra) countDownload(row).then(meta); };
  btns.append(b1, b2);
  if (!extra) {
    const b3 = el('button', 'btn big', t('copyLink')); b3.type = 'button';
    b3.onclick = async () => { await copyText(location.origin + location.pathname + '#card=' + row.id); toast(t('copied')); };
    btns.append(b3);
  }
  $('dhowT').textContent = t('howTitle'); $('dhow').textContent = t('how');
  $('dtool').textContent = t('toolLink'); $('dtool').href = LANG === 'en' ? CFG.zipEn : CFG.zipKo;
  $('dclose').setAttribute('aria-label', t('close')); $('dclose').title = t('close'); $('dclose').onclick = () => d.close();
  const ex = $('dextra'); ex.replaceChildren(); if (extra) ex.append(extra);
  ready.then(() => show(n, false));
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
