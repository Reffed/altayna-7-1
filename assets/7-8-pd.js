(window.ALT_MODES = window.ALT_MODES || {})['7-8-pd'] = 'a';
/* Необязательные сведения профиля: отчество и день рождения. Для каждой цели — своё пустое согласие; без него не сохраняем.
   Рядом храним дату, версию и цель согласия. На WordPress то же должно писаться на сервере. «Удалить» = отзыв согласия. */
(() => {
  const VER = '0.1 от 27.12.2026';   // версия текста согласия — менять вместе с документом
  const MON = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'], MAX = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const link = (a, t) => `<a href="soglasie-dannye.html#${a}" target="_blank" rel="noopener">${t}</a>`;
  const F = {
    patr: { h: 'Отчество', p: 'Нужно, только если хотите, чтобы мы так к вам обращались.', a: 'p1-1', c: 'отчества',
      inp: () => '<label for="pdPatr">Отчество</label><input id="pdPatr" maxlength="60" autocomplete="additional-name">',
      get: f => { const v = f.querySelector('#pdPatr').value.trim(); return v ? { v } : { e: 'Напишите отчество.' }; }, show: v => esc(v) },
    bday: { h: 'День рождения', p: 'Для подарочных бонусов. Год не нужен. <span class="pd-need">✎ Размер подарка уточнит бренд</span>', a: 'p1-2', c: 'дня рождения',
      inp: () => `<div class="pd-row"><div><label for="pdDay">День</label><input id="pdDay" type="number" inputmode="numeric" min="1" max="31"></div><div><label for="pdMon">Месяц</label><select id="pdMon">${MON.map((m, i) => `<option value="${i}">${m}</option>`).join('')}</select></div></div>`,
      get: f => { const d = +f.querySelector('#pdDay').value, m = +f.querySelector('#pdMon').value; return Number.isInteger(d) && d >= 1 && d <= MAX[m] ? { v: { d, m } } : { e: `Проверьте день: в этом месяце от 1 до ${MAX[m]}.` }; }, show: v => `${v.d} ${MON[v.m]}` },
  };
  window.pdProfile = () => {
    const box = document.getElementById('pdProf'); if (!box) return;
    const u = user(), pd = u.pd || {};
    box.innerHTML = Object.entries(F).map(([k, f]) => pd[k]
      ? `<div class="pd-opt"><h3>${f.h}: ${f.show(pd[k].v)}</h3><p>Согласие дано ${esc(pd[k].at)}. Если удалить, согласие отзывается.</p><button type="button" class="btn ghost small" data-del="${k}">Удалить</button></div>`
      : `<form class="pd-opt" data-k="${k}" novalidate><h3>${f.h} <small>(по желанию)</small></h3><p>${f.p}</p>${f.inp()}
         <label class="check"><input type="checkbox"><span>${`Даю согласие на обработку ${f.c}: `}${link(f.a, 'текст согласия')}</span></label><p class="pd-err" role="alert"></p><button class="btn small">Сохранить</button></form>`).join('');
    const save = (k, v) => { const x = user(); x.pd = { ...x.pd }; if (v) x.pd[k] = v; else delete x.pd[k]; store.set('user', x); window.pdProfile(); };
    box.querySelectorAll('form').forEach(f => { f.onsubmit = e => { e.preventDefault(); const r = F[f.dataset.k].get(f), er = f.querySelector('.pd-err');
      if (r.e) { er.textContent = r.e; return; }
      if (!f.querySelector('[type=checkbox]').checked) { er.textContent = 'Чтобы сохранить, отметьте согласие.'; return; }
      save(f.dataset.k, { v: r.v, at: new Date().toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' }), ver: VER, goal: F[f.dataset.k].h }); }; });
    box.querySelectorAll('[data-del]').forEach(b => { b.onclick = () => save(b.dataset.del); });
  };
  window.pdProfile();
})();
