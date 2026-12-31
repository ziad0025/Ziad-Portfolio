/* ================================================================
   طابع العنكبوت: شبكة تفاعلية في الـ Hero، شبك في الأركان،
   عنكبوت نازل على خيط مع الاسكرول، وخيوط مكان الضغطة.
   ================================================================ */
(() => {
  const NS = 'http://www.w3.org/2000/svg';

  /* ---------- 1) الشبكة الكبيرة ورا الصورة (بتتهز مع الماوس) ---------- */
//   const hero = document.querySelector('.hero');
//   const canvas = document.querySelector('.hero-web');
//   const ctx = canvas.getContext('2d');
//   const SPOKES = 18, RINGS = 11;
//   const mouse = { x: -9999, y: -9999 };
//   let nodes = [], center, width, height, start = null, visible = true;
// 
//   function build() {
//     const dpr = Math.min(devicePixelRatio || 1, 2);
//     width = hero.clientWidth; height = hero.clientHeight;
//     canvas.width = width * dpr; canvas.height = height * dpr;
//     ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//     const mobile = width <= 760;
//     center = { x: width * (mobile ? 0.5 : 0.58), y: height * (mobile ? 0.3 : 0.4) };
//     const radius = Math.hypot(width, height) * 0.62;
//     nodes = Array.from({ length: SPOKES }, (_, s) => {
//       // زاوية فيها اختلاف بسيط عشان الشبكة تبان طبيعية
//       const angle = (s / SPOKES) * Math.PI * 2 + Math.sin(s * 7.3) * 0.07;
//       return Array.from({ length: RINGS }, (_, r) => {
//         const d = radius * Math.pow((r + 1) / RINGS, 1.35) * (1 + Math.sin(s * 3.1 + r * 1.7) * 0.025);
//         const x = center.x + Math.cos(angle) * d, y = center.y + Math.sin(angle) * d;
//         return { hx: x, hy: y, x, y, vx: 0, vy: 0 };
//       });
//     });
//   }
// 
//   function draw(time) {
//     requestAnimationFrame(draw);
//     if (!visible) return;
//     start ??= time;
//     const grow = 1 - Math.pow(1 - Math.min(1, (time - start) / 2200), 3); // الشبكة بتتفرد أول ما الصفحة تفتح
// 
//     for (const spoke of nodes) for (const n of spoke) {
//       const dx = n.x - mouse.x, dy = n.y - mouse.y, dist = Math.hypot(dx, dy);
//       if (dist < 150 && dist > 0) { const push = (1 - dist / 150) * 2.4; n.vx += dx / dist * push; n.vy += dy / dist * push; }
//       n.vx = (n.vx + (n.hx - n.x) * 0.045) * 0.86;
//       n.vy = (n.vy + (n.hy - n.y) * 0.045) * 0.86;
//       n.x += n.vx; n.y += n.vy;
//     }
// 
//     ctx.clearRect(0, 0, width, height);
//     const fade = ctx.createRadialGradient(center.x, center.y, 0, center.x, center.y, Math.max(width, height) * 0.75);
//     fade.addColorStop(0, 'rgba(255,235,232,.55)');
//     fade.addColorStop(0.55, 'rgba(255,110,110,.34)');
//     fade.addColorStop(1, 'rgba(217,38,46,.08)');
//     ctx.strokeStyle = fade;
//     ctx.lineWidth = 1;
//     ctx.save();
//     ctx.beginPath();
//     ctx.arc(center.x, center.y, Math.hypot(width, height) * grow, 0, Math.PI * 2);
//     ctx.clip();
// 
//     ctx.beginPath();
//     for (const spoke of nodes) {
//       ctx.moveTo(center.x, center.y);
//       for (const n of spoke) ctx.lineTo(n.x, n.y);
//     }
//     for (let r = 0; r < RINGS; r++) {
//       for (let s = 0; s < SPOKES; s++) {
//         const a = nodes[s][r], b = nodes[(s + 1) % SPOKES][r];
//         // الخيط بين كل شعاعين مرخي ناحية المركز
//         const cx = (a.x + b.x) / 2 + (center.x - (a.x + b.x) / 2) * 0.13;
//         const cy = (a.y + b.y) / 2 + (center.y - (a.y + b.y) / 2) * 0.13;
//         ctx.moveTo(a.x, a.y);
//         ctx.quadraticCurveTo(cx, cy, b.x, b.y);
//       }
//     }
//     ctx.stroke();
//     ctx.restore();
//   }
// 
//   hero.addEventListener('pointermove', e => { const b = hero.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; });
//   hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
//   new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(hero);
//   new ResizeObserver(build).observe(hero);
//   build();
//   requestAnimationFrame(draw);

  /* ---------- 2) ربع شبكة في أركان الأقسام والملفات ---------- */
  function cornerPath() {
    const angles = [0, 17, 35, 53, 71, 90].map(a => a * Math.PI / 180);
    const point = (a, r) => `${(400 - Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
    let d = angles.map(a => `M400 0L${point(a, 390)}`).join('');
    [50, 100, 160, 230, 305, 375].forEach(r => {
      for (let i = 0; i < angles.length - 1; i++) {
        d += `M${point(angles[i], r)}Q${point((angles[i] + angles[i + 1]) / 2, r * 0.84)} ${point(angles[i + 1], r)}`;
      }
    });
    return d;
  }
  const path = cornerPath();
  function corner(target, extra = '') {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 400 400');
    svg.setAttribute('class', `corner-web ${extra}`);
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = `<path d="${path}" fill="none" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
    target.prepend(svg);
  }
  corner(document.querySelector('.about'));
  corner(document.querySelector('.skills'), 'left');
  corner(document.querySelector('.contact'), 'left bottom');
  document.querySelectorAll('.file-body').forEach(body => corner(body));

  /* ---------- 3) العنكبوت اللي بينزل مع الاسكرول ---------- */
  const dropper = document.createElement('div');
  dropper.className = 'dropper';
  dropper.innerHTML = `<i></i><button type="button" aria-label="Back to top">
    <svg viewBox="0 0 30 34" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M13 15L7 11 6 4M13 17L4 15 1 9M13 19L4 21 2 28M13 21L8 26 8 32M17 15L23 11 24 4M17 17L26 15 29 9M17 19L26 21 28 28M17 21L22 26 22 32"/>
      </g>
      <g fill="currentColor"><ellipse cx="15" cy="23" rx="5" ry="6.5"/><circle cx="15" cy="14" r="3.6"/></g>
    </svg></button>`;
  document.body.append(dropper);
  const placeSpider = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? scrollY / max : 0;
    dropper.style.setProperty('--len', `${90 + p * (innerHeight - 190)}px`);
  };
  addEventListener('scroll', placeSpider, { passive: true });
  addEventListener('resize', placeSpider);
  placeSpider();
  dropper.querySelector('button').addEventListener('click', () => document.querySelector('.footer a').click());

  /* ---------- 4) خيوط مكان الضغطة ---------- */
  let shot = '';
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, b = (i + 1) * Math.PI / 4;
    shot += `M60 60L${60 + Math.cos(a) * 56} ${60 + Math.sin(a) * 56}`;
    for (const r of [18, 34, 48]) {
      shot += `M${60 + Math.cos(a) * r} ${60 + Math.sin(a) * r}Q60 60 ${60 + Math.cos(b) * r} ${60 + Math.sin(b) * r}`;
    }
  }
  addEventListener('pointerdown', e => {
    if (e.button !== 0 || e.pointerType === 'touch' || e.target.closest('input, textarea, dialog')) return;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 120 120');
    svg.setAttribute('class', 'web-shot');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.left = `${e.clientX}px`;
    svg.style.top = `${e.clientY}px`;
    svg.innerHTML = `<path d="${shot}" fill="none" stroke="currentColor" stroke-width=".9"/>`;
    document.body.append(svg);
    setTimeout(() => svg.remove(), 700);
  });
})();
