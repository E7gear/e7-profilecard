'use strict';
let current = null;

// Step bar: 1 file, 2 details, 3 sent.
function step(k, finished) {
  [...$('stepsBar').children].forEach((li, i) => {
    li.toggleAttribute('aria-current', false);
    li.classList.toggle('done', i < k - 1 || (finished && i === k - 1));
    if (i === k - 1 && !finished) li.setAttribute('aria-current', 'step');
  });
}
function msg(text, kind) { $('msg').textContent = text || ''; $('msg').className = 'msg' + (kind ? ' ' + kind : ''); }
async function take(text) {
  try {
    const { card, changed } = readCard(text);
    await ready; current = card; draw($('prev'), card);
    const li = (k, v, cls) => { const x = el('li', cls || '', t(k, v)); return x; };
    $('info').replaceChildren(li('okFmt'), li('okLayers', { n: card.layers.length }), li('okColors'),
      card.texts ? li('textN', { n: card.texts.length }) : li('noText', null, 'note'), ...(changed ? [li('fixed', { n: changed }, 'fix')] : []));
    step(2);
    if (!$('title').value.trim() && card.sourceName !== 'card') $('title').value = card.sourceName.slice(0, 60);
    msg('');
  } catch (e) {
    current = null; $('info').replaceChildren(); step(1); $('prev').getContext('2d').clearRect(0, 0, 9999, 9999);
    msg(e.message, 'err');
  }
}
async function send() {
  if (!current) return msg(t('needCard'), 'err');
  const title = $('title').value.trim(), author = $('author').value.trim(), note = $('note').value.trim();
  if (!title || !author || !$('agree').checked) return msg(t('needFields'), 'err');
  if ($('website').value) return msg(t('sent'), 'ok'); // bot trap: pretend success
  const last = +localStorage.getItem('e7pc-last-submit') || 0;
  if (Date.now() - last < 60000) return msg(t('wait'), 'err');
  $('send').disabled = true; msg(t('sending'));
  try {
    await api(REST, { method: 'POST', body: { title: title.slice(0, 60), author: author.slice(0, 30), note: note.slice(0, 300), card: current }, prefer: 'return=minimal' });
    localStorage.setItem('e7pc-last-submit', String(Date.now()));
    localStorage.setItem('e7pc-author', author);
    msg(t('sent'), 'ok'); step(3, true);
    current = null; $('raw').value = ''; $('title').value = ''; $('note').value = ''; $('agree').checked = false; $('info').replaceChildren();
    $('prev').getContext('2d').clearRect(0, 0, 9999, 9999);
  } catch (e) {
    console.error(e); msg(e.status === 402 ? t('srvPaused') : /queue full/.test(e.message) ? t('full') : t('sendFail'), 'err');
  } finally { $('send').disabled = false; }
}

setupLang(() => { if (current) take(current); });
api(REST + '?select=id&limit=1').catch(() => {}); // tells people before they fill in the form when the server is paused
$('author').value = localStorage.getItem('e7pc-author') || '';
$('pick').onclick = () => $('file').click();
$('file').onchange = async e => { const f = e.target.files[0]; if (f) { $('raw').value = ''; await take(await f.text()); } e.target.value = ''; };
$('checkBtn').onclick = () => take($('raw').value);
$('raw').addEventListener('paste', () => setTimeout(() => take($('raw').value), 0));
$('send').onclick = send;
// Sent from the web editor ([Submit to gallery]): fill in the design right away.
{ let d = null; try { d = localStorage.getItem('e7pc-upload-draft'); localStorage.removeItem('e7pc-upload-draft'); } catch {} if (d) { $('raw').value = d; take(d); } }
for (const ev of ['dragover', 'drop']) document.addEventListener(ev, async e => {
  e.preventDefault();
  if (ev === 'drop' && e.dataTransfer.files[0]) take(await e.dataTransfer.files[0].text());
});
