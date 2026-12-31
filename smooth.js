/* ================================================================
   اسكرول ناعم بعجلة الماوس على الكمبيوتر (الموبايل أصلًا ناعم).
   EASE: رقم أصغر = أنعم وأبطأ، رقم أكبر = أسرع (من 0.05 لـ 0.2).
   ================================================================ */
(() => {
  if (!matchMedia('(pointer: fine)').matches) return;
  const EASE = 0.085;
  let target = scrollY, current = scrollY, frame = 0, last = 0;

  const limit = v => Math.max(0, Math.min(v, document.documentElement.scrollHeight - innerHeight));
  const stop = () => { cancelAnimationFrame(frame); frame = 0; };

  function step(time) {
    const passed = Math.min(64, time - last || 16.7);
    last = time;
    current += (target - current) * (1 - Math.pow(1 - EASE, passed / 16.7)); // نفس السرعة على أي شاشة
    if (Math.abs(target - current) < 0.5) current = target;
    scrollTo({ top: current, behavior: 'instant' });
    frame = current === target ? 0 : requestAnimationFrame(step);
  }
  function go(to) {
    if (!frame) { current = scrollY; last = performance.now(); frame = requestAnimationFrame(step); }
    target = limit(to);
  }

  addEventListener('wheel', e => {
    // سيب الزوم، والسحب الأفقي، والمنيو، والتصميم المكبر، وخانة الرسالة يشتغلوا عادي
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || document.querySelector('dialog[open]') || document.body.style.overflow === 'hidden') return;
    const area = e.target.closest('textarea');
    if (area && area.scrollHeight > area.clientHeight) return;
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1;
    go((frame ? target : scrollY) + e.deltaY * unit);
  }, { passive: false });

  // روابط المنيو والأزرار بتتحرك بنفس النعومة
  addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    const section = link && document.querySelector(link.hash);
    if (!section) return;
    e.preventDefault();
    go(section.getBoundingClientRect().top + scrollY);
    try { history.replaceState(null, '', link.hash); } catch {}
  });

  // أي تحكم تاني من المستخدم (كيبورد أو scrollbar) بيوقف الحركة فورًا
  addEventListener('keydown', stop);
  addEventListener('mousedown', stop);
})();
