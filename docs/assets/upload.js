'use strict';
let current = null;

function msg(text, kind) { $('msg').textContent = text || ''; $('msg').className = 'msg' + (kind ? ' ' + kind : ''); }
async function take(text) {
  try {
    const { card, changed } = readCard(text);
    await ready; current = card; draw($('prev'), card);
    $('info').textContent = t('okFmt') + ' · ' + card.layers.length + ' ' + t('shapes') + (card.texts ? ' · ' + card.texts.length + ' ' + t('texts') : '') + (changed ? ' · ' + t('fixed', { n: changed }) : '');
    if (!$('title').value.trim() && card.sourceName !== 'card') $('title').value = card.sourceName.slice(0, 60);
    msg('');
  } catch (e) {
    current = null; $('info').textContent = ''; $('prev').getContext('2d').clearRect(0, 0, 9999, 9999);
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
    msg(t('sent'), 'ok');
    current = null; $('raw').value = ''; $('title').value = ''; $('note').value = ''; $('agree').checked = false; $('info').textContent = '';
    $('prev').getContext('2d').clearRect(0, 0, 9999, 9999);
  } catch (e) {
    console.error(e); msg(/queue full/.test(e.message) ? t('full') : t('sendFail'), 'err');
  } finally { $('send').disabled = false; }
}

setupLang(() => { if (current) take(current); });
$('author').value = localStorage.getItem('e7pc-author') || '';
$('pick').onclick = () => $('file').click();
$('file').onchange = async e => { const f = e.target.files[0]; if (f) { $('raw').value = ''; await take(await f.text()); } e.target.value = ''; };
$('checkBtn').onclick = () => take($('raw').value);
$('raw').addEventListener('paste', () => setTimeout(() => take($('raw').value), 0));
$('send').onclick = send;
for (const ev of ['dragover', 'drop']) document.addEventListener(ev, async e => {
  e.preventDefault();
  if (ev === 'drop' && e.dataTransfer.files[0]) take(await e.dataTransfer.files[0].text());
});
