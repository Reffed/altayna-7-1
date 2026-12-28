/* Вариант 7 «День и ночь»: тема по времени на Алтае (UTC+7) + ручной переключатель */
(() => {
  const Q = new URLSearchParams(location.search), html = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || Q.has('shot');
  const altaiNow = () => { const d = new Date(Date.now() + 7 * 3600e3); return [d.getUTCHours(), d.getUTCMinutes()]; };
  const isDay = () => html.classList.contains('day');
  let btn;
  const label = () => { if (btn) btn.innerHTML = isDay() ? '<span class="ic">☾</span><span class="lbl">Ночь</span>' : '<span class="ic">☀</span><span class="lbl">День</span>'; };
  const apply = m => { html.classList.toggle('day', m === 'day'); html.classList.toggle('night', m !== 'day'); label(); };
  const KEY = 'alt78_mode', H = 3600e3;
  const auto = () => { const h = altaiNow()[0]; return h >= 7 && h < 20 ? 'day' : 'night'; };
  const nextTurn = () => { const a = Date.now() + 7 * H, d = Math.floor(a / 864e5) * 864e5, h = (a - d) / H; return d + (h < 7 ? 7 : h < 20 ? 20 : 31) * H - 7 * H; };
  const save = m => { try { localStorage.setItem(KEY, JSON.stringify({ m, till: nextTurn() })); } catch (e) {} };
  const want = () => { try { const r = JSON.parse(localStorage.getItem(KEY)); if (r && r.till > Date.now() && (r.m === 'day' || r.m === 'night')) return r.m; } catch (e) {} return auto(); };
  const clock = () => { const [h, m] = altaiNow(); return `Сейчас на Алтае <b>${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}</b> — ${auto() === 'day' ? 'день ☀' : 'ночь ☾'}`; };
  // другая вкладка, «Назад», возврат на страницу, наступили 7:00 или 20:00 → показываем нужную тему
  const sync = () => { if (!Q.has('mode') && (want() === 'day') !== isDay()) apply(want()); const c = document.querySelector('.altai-time'); if (c) c.innerHTML = clock(); };
  addEventListener('storage', e => { if (e.key === KEY) sync(); });
  addEventListener('pageshow', sync); document.addEventListener('visibilitychange', () => document.hidden || sync()); setInterval(sync, 20000);

  function switchTo(m) {
    if (!document.startViewTransition || still) return apply(m);
    const r = btn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = document.startViewTransition(() => apply(m));
    vt.ready.then(() => html.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] },
      { duration: 900, easing: 'cubic-bezier(.6,0,.3,1)', pseudoElement: '::view-transition-new(root)' }));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const icons = document.querySelector('.header .icons');
    if (icons) {
      btn = document.createElement('button'); btn.className = 'pill mode-btn'; btn.type = 'button';
      btn.setAttribute('aria-label', 'Переключить день и ночь');
      btn.onclick = () => { const m = isDay() ? 'night' : 'day'; save(m); switchTo(m); };
      icons.prepend(btn); label();
    }
    const hero = document.querySelector('.hero');
    if (hero) {
      hero.querySelector('.aurora')?.insertAdjacentHTML('afterend', '<div class="clouds" aria-hidden="true"><i></i><i></i><i></i></div>');
      hero.querySelector('.lead')?.insertAdjacentHTML('afterend',
        `<p class="altai-time">${clock()}</p>`);
    }
  });
})();
