'use strict';
// Web editor glue (editor.html): the shipped program editor plus gallery links.
// Gallery -> editor: core.js leaves the card in localStorage 'e7pc-editor-import'.
// Editor -> upload: this leaves the card in 'e7pc-upload-draft' for upload.js.
(function () {
  const W = {
    gallery: ['작품', 'Works'], upload: ['작품 등록', 'Submit'], editor: ['편집기', 'Editor'], commission: ['커미션', 'Commissions'], contact: ['문의', 'Contact'],
    gameNote: ['게임 배치는 Windows 프로그램에서 해요', 'Placing in the game needs the Windows tool'],
    tool: ['프로그램 받기', 'Get the tool'],
    toUpload: ['갤러리에 올리기', 'Submit to gallery'],
    help4: ['저장한 JSON은 Windows 프로그램(E7ProfileCard)의 내 카드에 넣어 게임에 배치하세요. [갤러리에 올리기]로 바로 등록할 수도 있어요. 작업 중인 카드는 이 브라우저에 자동으로 남지만, 오래 보관하려면 JSON으로 저장해 두세요.',
      'Put the saved JSON in My cards of the Windows tool (E7ProfileCard) to place it in the game, or use [Submit to gallery]. Your current card stays in this browser, but save the JSON to keep it for good.'],
    replace: ['편집 중인 카드를 갤러리 작품으로 바꿀까요?\n(되돌리기로 지금 카드로 돌아올 수 있어요)', 'Replace the card you are editing with this gallery work?\n(Undo brings your current card back.)'],
    opened: ['갤러리 작품을 열었어요.', 'Opened the gallery work.'],
    themeOn: ['야간 모드', 'Night mode'], themeOff: ['밝은 모드', 'Light mode'],
    title: ['Epic Seven Profile Card Editor | 에픽세븐 프로필 카드 편집기', 'Epic Seven Profile Card Editor | 에픽세븐 프로필 카드 편집기'],
  };
  const ZIP = 'https://github.com/E7gear/e7-profilecard/releases/latest/download/E7ProfileCard-Windows.zip';
  const w = k => LANG.startsWith('zh') ? ZH.editor[k][LANG === 'zh-Hant' ? 0 : 1] : W[k][LANG === 'ko' ? 0 : 1]; // ZH: zh.js
  const q = id => document.getElementById(id);

  document.documentElement.lang = LANG;
  document.title = w('title');
  for (const e of document.querySelectorAll('[data-w]')) e.textContent = w(e.dataset.w);
  q('wbTool').href = ZIP;
  // Unread commission news: this page has no network access, so show what the last gallery page found.
  const unread = () => { let n = 0; try { n = +localStorage.getItem('e7pc-unread') || 0; } catch {} document.querySelector('[data-w=commission]').classList.toggle('unread-dot', n > 0); };
  unread(); addEventListener('storage', unread);
  q('wbLang').value = LANG;
  // Language: the editor's text is fixed at load, so save the choice and reload (the card is kept in localStorage).
  q('wbLang').onchange = () => { try { localStorage.setItem('e7pc-lang', q('wbLang').value); } catch {} location.reload(); };
  // Phones: a short icon for the theme button so the bar fits, and no floating panels (they cover the card and cannot be resized by touch).
  const narrow = matchMedia('(max-width: 480px)'), phone = matchMedia('(max-width: 820px)');
  const themeText = () => {
    const dark = document.documentElement.dataset.theme === 'dark', label = dark ? w('themeOff') : w('themeOn');
    q('wbTheme').textContent = narrow.matches ? (dark ? '☀' : '☾') : label; q('wbTheme').title = label; q('wbTheme').setAttribute('aria-label', label);
  };
  narrow.addEventListener('change', themeText);
  function phoneLayout() {
    for (const b of document.querySelectorAll('.panel')) {
      const pop = b._tools && b._tools[1]; if (!pop) continue;
      if (phone.matches && b.classList.contains('floating')) pop.click();
      pop.style.display = phone.matches ? 'none' : '';
    }
  }
  phone.addEventListener('change', phoneLayout);
  themeText();
  q('wbTheme').onclick = () => {
    const n = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = n; try { localStorage.setItem('e7pc-theme', n); } catch {}
    themeText();
  };

  function take(key) { let v = null; try { v = localStorage.getItem(key); localStorage.removeItem(key); } catch {} return v; }
  // A card is "empty" when it is still the plain white new card.
  const isBlank = () => !texts.length && layers.length <= 1 && (!layers[0] || layers[0].type === 'square' && String(layers[0].color).toLowerCase() === '#ffffff');

  (function ready() {
    if (!q('save') || !q('save').onclick) return setTimeout(ready, 50);
    setTimeout(() => {
      document.title = w('title');
      const h = document.querySelector('[data-t=help4]'); if (h) h.textContent = w('help4');
      const up = document.createElement('button'); up.type = 'button'; up.id = 'wbUpload'; up.textContent = w('toUpload');
      up.onclick = () => {
        if (!layers.length) { q('error').textContent = t('needOne'); return; }
        try { localStorage.setItem('e7pc-upload-draft', JSON.stringify(project())); } catch {}
        location.href = 'upload.html';
      };
      q('save').after(up);
      phoneLayout();
      const raw = take('e7pc-editor-import');
      if (raw) {
        try {
          const p = JSON.parse(raw);
          if (isBlank() || confirm(w('replace'))) {
            load(p); sel = -1; tsel = -1; render(); if (typeof fitZoom === 'function') fitZoom();
            q('error').textContent = w('opened');
          }
        } catch (e) { q('error').textContent = 'Error · ' + e.message; }
      }
    }, 0);
  })();

  // Visitor count, same as the gallery pages (cookieless GoatCounter, live site only).
  if (location.hostname === 'e7gear.github.io') {
    try {
      const p = new URLSearchParams({ p: location.pathname, t: document.title || '' });
      try { const r = new URL(document.referrer); if (r.hostname !== location.hostname) p.set('r', r.origin); } catch { /* no referrer */ }
      if (screen && screen.width) p.set('s', String(screen.width));
      p.set('rnd', String(Math.random()).slice(2, 10));
      const img = new Image(); img.referrerPolicy = 'no-referrer';
      img.src = 'https://e7gear.goatcounter.com/count?' + p;
    } catch { /* counting must never break the page */ }
  }
})();
