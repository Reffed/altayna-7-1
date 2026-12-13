/* 7.1 «Бирюза»: лучи сквозь сосны, гладь воды внизу первого экрана, блики на воде */
document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero'); if (!hero) return;
  hero.querySelector('.bg')?.insertAdjacentHTML('afterend', '<div class="x71-rays" aria-hidden="true"></div>');
  const svg = hero.querySelector('.front svg');
  if (svg) svg.innerHTML =
    '<path d="M0 190 L0 118 C 180 92 360 146 540 120 S 900 92 1080 120 S 1320 146 1440 112 L1440 190Z"/>' +
    '<path d="M0 190 L0 150 C 200 132 400 168 600 150 S 1000 132 1200 152 S 1380 160 1440 148 L1440 190Z"/>';
  const g = document.createElement('div'); g.className = 'x71-glints'; g.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 22; i++) {
    const t = document.createElement('i');
    t.style.cssText = `left:${4 + Math.random() * 92}%;top:${20 + Math.random() * 70}%;animation-delay:${-Math.random() * 3.4}s;animation-duration:${2.6 + Math.random() * 2.4}s`;
    g.appendChild(t);
  }
  hero.querySelector('.front')?.before(g);
});
