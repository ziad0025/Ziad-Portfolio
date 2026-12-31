/* ================================================================
   الحركة المربوطة بالاسكرول: كل ما تنزل، المشهد بيتحرك زي الفيديو.
   غير الأرقام هنا لو عايز الحركة أقوى أو أهدى.
   ================================================================ */
(() => {
  // لو الشاشة قصيرة جدًا: الموقع بيفضل ثابت وكل المحتوى ظاهر
  if (innerHeight < 560) return;
  document.documentElement.classList.add('cine');

  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const clamp = v => Math.min(1, Math.max(0, v));
  const ease = v => 1 - Math.pow(1 - v, 3);

  const hero = $('.hero'), word = $('.hero-word'), portrait = $('.hero-portrait img'), copy = $('.hero-copy');
  const cards = $$('.project');
  const reel = $('.reel'), shots = $$('.art button'), counter = $('.counter');
  const heads = $$('.section-head h2'), rows = $$('.skill-row'), traits = $$('.traits article');

  const STEP = 0.42; // مسافة الاسكرول لكل تصميم (نسبة من ارتفاع الشاشة)
  function size() { reel.style.height = `${innerHeight * (1 + STEP * (shots.length - 1))}px`; }

  // من 0 (العنصر لسه تحت الشاشة) لـ 1 (دخل مكانه)
  const enter = (el, distance = 0.45) => ease(clamp((innerHeight - el.parentElement.getBoundingClientRect().top - el.offsetTop) / (innerHeight * distance)));

  function render() {
    const vh = innerHeight, mobile = innerWidth <= 760;

    /* 1) الـ Hero: الكاميرا بتقرب والكلمة بتبعد */
    const h = clamp(scrollY / hero.offsetHeight);
    word.style.scale = 1 + h * 0.35;
    word.style.opacity = 1 - h * 0.8;
    portrait.style.scale = 1 + h * 0.14;
    copy.style.translate = mobile ? '' : `0 ${h * -140}px`;
    copy.style.opacity = mobile ? '' : 1 - clamp(h * 1.6);

    /* 2) الملفات: الجديد بيطلع مايل ويتعدل، والقديم بيرجع لورا ويضلم */
    const boxes = cards.map(c => c.getBoundingClientRect());
    cards.forEach((card, i) => {
      const stick = parseFloat(getComputedStyle(card).top);
      const inP = clamp((vh - boxes[i].top) / (vh - stick));
      const next = boxes[i + 1];
      const nextStick = stick + 10;
      const out = next ? clamp((vh - next.top) / (vh - nextStick)) : 0;
      const file = card.firstElementChild;
      file.style.transform = `perspective(1400px) rotateX(${(1 - ease(inP)) * -22 + out * 10}deg) scale(${0.9 + ease(inP) * 0.1 - out * 0.09})`;
      file.style.filter = `brightness(${1 - out * 0.75})`;
      // الملف اللي اتغطى بالكامل يختفي خالص
      const after = boxes[i + 2];
      file.style.opacity = after ? 1 - clamp((vh - after.top) / (vh * 0.6)) : 1;
    });

    /* 3) معرض التصميمات 3D */
    const r = reel.getBoundingClientRect();
    const pos = clamp(-r.top / (r.height - vh)) * (shots.length - 1);
    const gap = mobile ? innerWidth * 0.62 : Math.min(innerWidth * 0.3, 430);
    shots.forEach((shot, i) => {
      const d = i - pos, a = Math.abs(d), side = Math.max(-1, Math.min(1, d));
      shot.style.transform = `translate(-50%,-50%) translate3d(${d * gap * (a > 1 ? 0.75 : 1)}px,0,${-a * 320}px) rotateY(${side * -38}deg)`;
      shot.style.opacity = clamp(1.4 - a * 0.45);
      shot.style.zIndex = 100 - Math.round(a * 10);
      shot.style.visibility = a > 3 ? 'hidden' : 'visible';
      shot.classList.toggle('current', a < 0.5);
    });
    counter.textContent = `${String(Math.round(pos) + 1).padStart(2, '0')} / ${String(shots.length).padStart(2, '0')}`;

    /* 4) العناوين والمهارات بتدخل بعمق */
    heads.forEach(el => {
      const p = enter(el);
      el.style.transform = `perspective(900px) rotateX(${(1 - p) * 70}deg)`;
      el.style.opacity = p;
    });
    rows.forEach((el, i) => {
      const p = enter(el, 0.35);
      el.style.transform = `perspective(1100px) translateX(${(1 - p) * (i % 2 ? 90 : -90)}px) rotateY(${(1 - p) * (i % 2 ? -18 : 18)}deg)`;
      el.style.opacity = p;
    });
    traits.forEach((el, i) => {
      const p = enter(el, 0.35 + i * 0.1);
      el.style.transform = `perspective(1000px) translateY(${(1 - p) * 70}px) rotateX(${(1 - p) * -40}deg)`;
      el.style.opacity = p;
    });
  }

  let waiting = false;
  const update = () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => { waiting = false; render(); });
  };

  // التنقل بالكيبورد: لما تصميم ياخد focus، الاسكرول يروحله
  shots.forEach((shot, i) => shot.addEventListener('focus', () => {
    if (!shot.matches(':focus-visible')) return;
    scrollTo({ top: scrollY + reel.getBoundingClientRect().top + i * STEP * innerHeight });
  }));
  // الضغط على تصميم في الجنب بيجيبه في النص الأول
  $('#design-projects').addEventListener('click', e => {
    const shot = e.target.closest('button');
    if (!shot || shot.classList.contains('current')) return;
    e.stopPropagation();
    scrollTo({ top: scrollY + reel.getBoundingClientRect().top + shots.indexOf(shot) * STEP * innerHeight });
  }, true);

  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', () => { size(); update(); });
  size();
  render();
})();
