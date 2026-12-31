/* أزرار مؤقتة لتجربة الألوان وتشغيل الحركة.
   بعد ما تختار: اكتب data-theme="اسم اللون" على وسم <html> وامسح الملف ده. */
(() => {
  const root = document.documentElement;
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  const box = document.createElement('div');
  box.className = 'tools';

  const themes = [['', 'Navy', '#0b0f18', '#3478f6'], ['ember', 'Ember', '#0f0c0a', '#ff7a3d'],
                  ['forest', 'Forest', '#12231d', '#dfa94a'], ['paper', 'Paper', '#ede7dc', '#1d49c9']];
  themes.forEach(([id, name, bg, accent]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.title = name;
    b.setAttribute('aria-label', `${name} colors`);
    b.setAttribute('aria-pressed', (root.dataset.theme || '') === id);
    b.style.background = `linear-gradient(135deg, ${bg} 55%, ${accent} 55%)`;
    b.addEventListener('click', () => {
      root.dataset.theme = id;
      save('theme', id);
      box.querySelectorAll('button[aria-pressed]').forEach(x => x.setAttribute('aria-pressed', x === b));
    });
    box.append(b);
  });

  // الزرار ده بيظهر بس لو الجهاز نفسه مقفل الأنيميشن
  if (window.reducedBySystem) {
    const m = document.createElement('button');
    m.type = 'button';
    m.className = 'motion';
    m.textContent = window.motionOff ? '▶ Play animations' : '❚❚ Stop animations';
    m.addEventListener('click', () => { save('motion', window.motionOff ? 'on' : 'off'); location.reload(); });
    box.append(m);
  }
  document.body.append(box);
})();
