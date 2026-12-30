'use strict';
// "This month's server cost" of the gallery page: a strip above the header, goal and progress above the footer, and one line after a download.
// Everything comes from support.json, edited by hand: { ko, intl } for the button alone, or with a goal { ko, intl, month: "2027-01", goal: 25, raised: 0, updated: "2027-01-03" } in US dollars.
// ko is the support page of the Korean screen, intl of every other language (a Korean PayPal account cannot be paid from Korea).
// Without the file nothing is shown, and a language without its https address shows nothing; in another month only the button stays, so an old amount never looks current.
const SUPPORT_KEY = 'e7pc-support-closed';
const SUPPORT_TXT = {
  ko: { title: '{m} 서버비', sum: '${r} / ${g}', done: '이번 달 서버비를 모두 모았습니다. 더 모인 금액은 다음 달 서버비로 씁니다.', plain: '서버 운영비', top: '서버비가 모이는 즉시 서버를 늘리겠습니다. 서버가 배고프지 않게 도와주세요.', give: '서버 밥 주기',
    about: '한 달 서버비가 모이면 바로 서버를 늘리겠습니다. 패트리온으로 받는 보상 없는 자율 후원이며, 후원하지 않아도 모든 기능은 무료입니다. 모인 금액은 사이트를 운영하는 데 필요한 비용에만 씁니다.', date: '{d} 기준 · 운영자가 직접 갱신', said: '카드를 받았습니다. 갤러리가 도움이 됐다면 서버비를 보태 주세요.', close: '닫기' },
  en: { title: 'Server cost for {m}', sum: '${r} of ${g}', done: 'This month is covered. Anything extra goes to next month\'s server cost.', plain: 'Server costs', top: 'The server grows as soon as its cost is covered. Help keep it fed.', give: 'Feed the server',
    about: 'As soon as one month of server cost comes in, the server gets a bigger plan. Voluntary support through Patreon, with no rewards. Everything stays free either way, and the money is only used for the costs of running the site.', date: 'As of {d} · updated by hand', said: 'Card downloaded. If the gallery helped you, you can chip in for the server.', close: 'Close' },
  'zh-Hant': { title: '{m}伺服器費用', sum: '${r} / ${g}', done: '本月的伺服器費用已湊齊，多出的金額會用於下個月。', plain: '伺服器費用', top: '湊齊伺服器費用後，將立即擴充伺服器。別讓伺服器餓肚子。', give: '餵飽伺服器',
    about: '湊齊一個月的伺服器費用後，將立即擴充伺服器。這是透過 Patreon 進行、沒有回饋的自願贊助。無論是否贊助，所有功能都免費，款項只用於網站營運所需的費用。', date: '截至 {d} · 由營運者手動更新', said: '卡片已下載。如果作品集對你有幫助，歡迎贊助伺服器費用。', close: '關閉' },
  'zh-Hans': { title: '{m}服务器费用', sum: '${r} / ${g}', done: '本月的服务器费用已凑齐，多出的金额会用于下个月。', plain: '服务器费用', top: '凑齐服务器费用后，将立即扩充服务器。别让服务器饿肚子。', give: '喂饱服务器',
    about: '凑齐一个月的服务器费用后，将立即扩充服务器。这是通过 Patreon 进行、没有回报的自愿赞助。无论是否赞助，所有功能都免费，款项只用于网站运营所需的费用。', date: '截至 {d} · 由运营者手动更新', said: '卡片已下载。如果画廊对你有帮助，欢迎赞助服务器费用。', close: '关闭' },
};
(async () => {
  let s; try { const r = await fetch('support.json', { cache: 'no-cache' }); if (!r.ok) return; s = await r.json(); } catch { return; }
  const url = () => { const u = LANG === 'ko' ? s.ko : s.intl; return /^https:\/\//.test(u || '') ? u : ''; };
  const now = new Date(), month = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');
  const goal = s.month === month && s.goal > 0 && s.raised >= 0;
  const HEART = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/></svg>';
  const link = cls => { const a = el('a', cls); a.target = '_blank'; a.rel = 'noopener noreferrer'; a.innerHTML = HEART; a.append(el('span')); return a; };
  const day = (v, o) => new Date(v + 'T00:00').toLocaleDateString(LOCALE[LANG], o), put = (x, v) => Object.entries(v).reduce((a, [k, b]) => a.replace('{' + k + '}', b), x);

  const box = el('aside', 'wrap support'), main = el('div', 'support-main'), head = el('div', 'support-head'), title = el('b'), sum = el('span'), bar = el('div', 'support-bar'), fill = el('i'), about = el('p'), date = el('p'), go = link('btn');
  head.append(title, sum); bar.append(fill); main.append(head, bar, about, date); box.append(main, go); document.querySelector('footer').before(box);
  sum.hidden = bar.hidden = date.hidden = !goal;
  if (goal) { fill.style.width = Math.min(100, s.raised / s.goal * 100) + '%'; bar.setAttribute('role', 'progressbar'); bar.setAttribute('aria-valuemin', 0); bar.setAttribute('aria-valuemax', s.goal); bar.setAttribute('aria-valuenow', Math.min(s.goal, s.raised)); }

  const top = link('support-top'), pitch = el('span', 'support-pitch'); top.prepend(pitch); document.querySelector('header.top').before(top);

  const line = el('div', 'support-line'), said = el('p'), go2 = link('support-go'), x = el('button', 'support-x', '×'); x.type = 'button'; line.setAttribute('role', 'status'); line.append(said, go2, x);
  const words = () => {
    const w = SUPPORT_TXT[LANG] || SUPPORT_TXT.en, u = url();
    top.hidden = box.hidden = line.hidden = !u; if (u) top.href = go.href = go2.href = u;
    pitch.textContent = w.top; top.lastChild.textContent = w.give; top.title = go.title = go2.title = w.about;
    go.lastChild.textContent = go2.lastChild.textContent = w.give; said.textContent = w.said; x.setAttribute('aria-label', w.close); x.title = w.close;
    title.textContent = goal ? put(w.title, { m: day(s.month + '-01', { month: 'long' }) }) : w.plain;
    about.textContent = (goal && s.raised >= s.goal ? w.done + ' ' : '') + w.about;
    if (goal) { sum.textContent = put(w.sum, { r: s.raised, g: s.goal }); bar.setAttribute('aria-label', title.textContent); bar.setAttribute('aria-valuetext', sum.textContent); date.textContent = put(w.date, { d: day(s.updated, { month: 'long', day: 'numeric' }) }); }
  };
  words(); new MutationObserver(words).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  const closed = () => { try { return !!localStorage.getItem(SUPPORT_KEY); } catch { return true; } };
  const close = () => { try { localStorage.setItem(SUPPORT_KEY, '1'); } catch {} line.remove(); };
  x.onclick = close; go2.addEventListener('click', () => setTimeout(close));
  let shown = false; // at most once per visit, even when it is not closed
  document.addEventListener('click', e => {
    if (shown || !url() || !e.target.closest('#dbtns .btn.primary') || closed()) return;
    shown = true; $('duse').after(line); $('detail').addEventListener('close', () => line.remove(), { once: true });
  });
})();
