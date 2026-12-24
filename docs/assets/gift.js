'use strict';
// Gift box, shown the same way by the gallery site and the Windows program (card-app/src/ui/gift.js is a copy of this
// file, made by card-app/build.py). The event itself, its dates, words and cards, is gift.json: see make_gift.py.
// host: { lang(), draw(canvas, card), label(key), buttons(gift, title, index) -> [elements], foot() -> element }
const GiftBox = (event, host) => {
  const day = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const today = day(new Date());
  if (!event || event.version !== 1 || !(event.start <= today && today <= event.end) || !Array.isArray(event.gifts) || !event.gifts.length) return null;
  const NS = 'http://www.w3.org/2000/svg', KEY = 'e7-gift-opened';
  const pick = o => o[host.lang()] || o.en;
  const node = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const button = (cls, text, fn) => { const b = node('button', cls, text); b.type = 'button'; b.onclick = fn; return b; };
  const opened = () => { try { return localStorage.getItem(KEY) === event.id; } catch { return false; } };
  const colors = n => { for (const k of ['box', 'ribbon']) if (/^#[0-9a-f]{6}$/i.test((event.colors || {})[k])) n.style.setProperty('--gift-' + k, event.colors[k]); return n; };

  // The lid is its own group so it can fly off.
  function boxArt() {
    const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 200 190'); s.setAttribute('class', 'gift-box'); s.setAttribute('aria-hidden', 'true');
    const g = (cls, parent) => { const n = document.createElementNS(NS, 'g'); n.setAttribute('class', cls); parent.append(n); return n; };
    const p = (cls, d, parent) => { const n = document.createElementNS(NS, 'path'); n.setAttribute('class', cls); n.setAttribute('d', d); parent.append(n); };
    const body = g('gift-body', s), lid = g('gift-lid', s);
    p('gb-box', 'M28 92H172V178Q172 184 166 184H34Q28 184 28 178Z', body);
    p('gb-dark', 'M28 92H172V104H28Z', body);
    p('gb-ribbon', 'M87 92H113V184H87Z', body);
    p('gb-dark', 'M87 92H113V104H87Z', body);
    p('gb-box', 'M22 62H178Q182 62 182 66V90Q182 94 178 94H22Q18 94 18 90V66Q18 62 22 62Z', lid);
    p('gb-light', 'M22 62H178Q182 62 182 66V69H18V66Q18 62 22 62Z', lid);
    p('gb-ribbon', 'M85 62H115V94H85Z', lid);
    p('gb-tail', 'M96 58L74 84L86 82L91 92L104 62ZM104 58L126 84L114 82L109 92L96 62Z', lid);
    p('gb-ribbon', 'M100 56C84 22 42 14 40 38C38 60 76 62 100 56ZM100 56C116 22 158 14 160 38C162 60 124 62 100 56Z', lid);
    p('gb-fold', 'M92 53C80 36 58 30 55 39C53 48 74 54 92 53ZM108 53C120 36 142 30 145 39C147 48 126 54 108 53Z', lid);
    p('gb-knot', 'M92 47H108Q112 47 112 51V61Q112 65 108 65H92Q88 65 88 61V51Q88 47 92 47Z', lid);
    return s;
  }

  // ---------- strip on the page ----------
  const panel = colors(node('section', 'gift')), art = node('div', 'gift-art'), words = node('div', 'gift-words');
  const tag = node('div', 'gift-tag'), title = node('b'), lead = node('p'), go = button('btn primary big', '', () => open());
  art.append(boxArt()); words.append(tag, title, lead); panel.append(art, words, go);
  const dates = [event.start, event.end].map(s => s.slice(5).replace('-', '.').replace(/^0/, '')).join('\u00a0–\u00a0');
  function refresh() {
    const x = pick(event.text);
    tag.textContent = x.tag + ' · ' + dates; title.textContent = x.title; lead.textContent = x.lead;
    go.textContent = opened() ? x.again : x.open; panel.classList.toggle('is-open', opened()); panel.setAttribute('aria-label', x.title);
    if (dlg && dlg.open) dlg.close();
  }

  // ---------- dialog ----------
  let dlg = null, timer = 0;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function finish() { clearTimeout(timer); dlg.dataset.state = 'done'; }
  function done() { go.textContent = pick(event.text).again; panel.classList.add('is-open'); }
  function open() {
    if (!dlg) {
      dlg = colors(node('dialog', 'gift-dlg')); document.body.append(dlg);
      dlg.addEventListener('click', e => { if (dlg.dataset.state === 'play') finish(); else if (e.target === dlg) dlg.close(); });
      dlg.addEventListener('close', () => clearTimeout(timer));
    }
    const first = !opened(), stage = node('div', 'gift-stage' + (event.gifts.length > 1 ? ' many' : ''));
    const close = button('gift-x', '', () => dlg.close()); close.setAttribute('aria-label', host.label('close')); close.title = host.label('close'); close.append('×');
    const cards = event.gifts.map((gift, i) => {
      const item = node('article', 'gift-item'), can = node('canvas', 'gift-card'), text = node('div', 'gift-text'), name = pick(gift.title);
      can.width = 756; can.height = 1116; can.setAttribute('role', 'img'); can.setAttribute('aria-label', name); host.draw(can, gift.card);
      const h = node('h2', '', name), row = node('div', 'gift-btns'); row.append(...host.buttons(gift, name, i));
      text.append(node('div', 'gift-tag', pick(event.text).tag), h, node('p', '', pick(gift.note)), row, host.foot());
      item.append(can, text); stage.append(item); return can;
    });
    dlg.setAttribute('aria-label', pick(event.text).title);
    const play = first && !still();
    if (play) { const light = node('div', 'gift-light'); light.append(boxArt()); for (let i = 0; i < 12; i++) light.append(node('i', 'gift-spark s' + i)); stage.append(light); }
    dlg.replaceChildren(close, stage); dlg.dataset.state = play ? 'play' : 'done';
    try { localStorage.setItem(KEY, event.id); } catch { /* storage blocked: the box just stays closed next time */ }
    dlg.showModal(); dlg.scrollTop = 0; done();
    if (!play) return;
    // every card starts inside the box, which stands in the middle of what is visible
    const s = dlg.getBoundingClientRect(), o = stage.getBoundingClientRect(), cx = s.left + s.width / 2, cy = s.top + s.height / 2 + 40;
    stage.lastChild.style.setProperty('--by', (cy - 40 - o.top) + 'px');
    for (const can of cards) { const r = can.getBoundingClientRect(); can.style.setProperty('--dx', (cx - r.left - r.width / 2) + 'px'); can.style.setProperty('--dy', (cy - r.top - r.height / 2) + 'px'); }
    timer = setTimeout(finish, 2300);
  }
  refresh();
  return { panel, refresh };
};
