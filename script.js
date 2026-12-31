// ========== بيانات المشاريع (عدل أو ضيف من هنا) ==========
const projects = [
      
    {title: "KoraSpot",
        description: "A comprehensive SaaS platform for sports facilities management, featuring real-time financial dashboards, custom branch controls, secure down-payment flows, automated email notifications, and an intuitive direct-booking interface for clients.",
        image: "Photo/koraspot.png",
        tags: ["Laravel Framework", "MySQL", "JavaScript", "Tailwind"],
        liveLink: "https://koraspot.sbs/",
        codeLink: "https://github.com/ziad0025/Football-sass.git",
        type: "code"
    },
    {
        title: "Menu L'Étoile",
        description: "A sophisticated fine-dining restaurant website featuring an interactive filterable menu, seamless reservation booking, and a smooth, responsive dark-themed UI.",
        image: "Photo/Menu L'Étoile.png",
        tags: ["HTML5", "Tailwind CSS", "JavaScript", "AOS.js"],
        liveLink: "https://ziad0025.github.io/Menu-L-toile/",
        codeLink: "https://github.com/ziad0025/Menu-L-toile.git",
        type: "code"
    },
    {
        title: "Developer Portfolio",
        description: "My personal space on the web. A fully responsive portfolio using a premium dark concept and sleek glow utilities.",
        image: "Photo/portfolio image.png",
        tags: ["HTML5", "Tailwind CSS", "JavaScript", "AOS.js"],
        liveLink: "https://ziad0025.github.io/Ziad-Portfolio/",
        codeLink: "https://github.com/ziad0025/Ziad-Portfolio.git",
        type: "code"
    },
    {
        title: "Leon Creative Agency",
        description: "A modern and clean creative agency template focusing on elegant layouts and pixel-perfect semantic HTML structure.",
        image: "Photo/image loan .png",
        tags: ["HTML5", "CSS3", "Grid & Flexbox"],
        liveLink: "https://ziad0025.github.io/Leon-template/",
        codeLink: "https://github.com/ziad0025/Leon-template.git",
        type: "code"
    },
    {
        title: "X Watch Landing Page",
        description: "A high-end product landing page designed to showcase luxury watches with hover effects.",
        image: "Photo/x-watch image .png",
        tags: ["HTML5", "CSS"],
        liveLink: "https://ziad0025.github.io/X-watch-landing-page/",
        codeLink: "https://github.com/ziad0025/X-watch-landing-page.git",
        type: "code"
    },

    // ===== مشاريع الديزاين =====
    {
        title: "Social Media Design",
        image: "Photo/graphics/orange juice.png",
        tags: ["Photoshop", "Social Media"],
        type: "design"
    },
    {
        title: "Social Media Design",
        image: "Photo/graphics/teacher.png",
        tags: ["Photoshop", "Social Media"],
        type: "design"
    },
    {
        title: "Social Media Design",
        image: "Photo/graphics/coffe-design.png",
        tags: ["Photoshop", "Social Media"],
        type: "design"
    },
    {
        title: "Social Media Design",
        image: "Photo/graphics/Artboard 1.jpg",
        tags: ["Photoshop", "Social Media"],
        type: "design"
    },
    {
        title: "Social Media Design",
        image: "Photo/graphics/Artboard 2.jpg",
        tags: ["Photoshop","Social Media"],
        type: "design"
    },
    {
        title: "Social Media Design",
        image: "Photo/graphics/Artboard 3.jpg",
        tags: ["Photoshop","Social Media"],
        type: "design"
    },
    {
        title: "Social Media Design",
        image: "Photo/graphics/Artboard 4.jpg",
        tags: ["Photoshop","Social Media"],
        type: "design"
    },
    {
        title: "Social Media Design",
        image: "Photo/graphics/frist.jpg",
        tags: ["Photoshop", "Social Media"],
        type: "design"
    },
    {
        title: "Social Media Design",
        image: "Photo/graphics/sec.jpg",
        tags: ["Photoshop", "Social Media"],
        type: "design"
    },


];

/* ========== Projects ========== */
// نسخة مصغرة وخفيفة من كل صورة (الأصلية بتفتح لما تضغط على التصميم)
const thumbs = {
  "Photo/koraspot.png": "koraspot",
  "Photo/Menu L'Étoile.png": "menu",
  "Photo/portfolio image.png": "portfolio",
  "Photo/image loan .png": "leon",
  "Photo/x-watch image .png": "xwatch",
  "Photo/graphics/orange juice.png": "orange",
  "Photo/graphics/teacher.png": "teacher",
  "Photo/graphics/coffe-design.png": "coffee",
  "Photo/graphics/Artboard 1.jpg": "art1",
  "Photo/graphics/Artboard 2.jpg": "art2",
  "Photo/graphics/Artboard 3.jpg": "art3",
  "Photo/graphics/Artboard 4.jpg": "art4",
  "Photo/graphics/frist.jpg": "first",
  "Photo/graphics/sec.jpg": "sec"
};
const thumb = src => thumbs[src] ? `assets/img/${thumbs[src]}.webp` : encodeURI(src);
// مقاسات الصور المصغرة: بتحجز مكانها قبل التحميل عشان الصفحة متتحركش
const sizes = {"xwatch": [1400, 1050], "art3": [1120, 1400], "orange": [1400, 1050], "coffee": [1400, 1050], "leon": [1400, 1050], "sec": [1050, 1400], "menu": [1400, 1050], "koraspot": [1400, 1050], "first": [1400, 787], "art2": [1120, 1400], "portfolio": [1400, 1050], "art1": [1120, 1400], "teacher": [1400, 1400], "art4": [1120, 1400]};
const dims = src => { const [w, h] = sizes[thumbs[src]] || [4, 5]; return `width="${w}" height="${h}"`; };
const tags = list => `<ul class="tags">${list.map(t => `<li>${t}</li>`).join('')}</ul>`;
const external = 'target="_blank" rel="noopener"';

document.querySelector('#code-projects').innerHTML = projects.filter(p => p.type === 'code').map((p, i) => `
  <article class="project" style="--i:${i}">
    <div class="file">
      <div class="file-tab"><b>0${i + 1}</b>${p.title}</div>
      <div class="file-body">
        <a class="shot" href="${p.liveLink}" ${external} tabindex="-1" aria-hidden="true"><img src="${thumb(p.image)}" alt=""></a>
        <div class="file-info">
          <h4>${p.title}</h4>
          <p>${p.description}</p>
          ${tags(p.tags)}
          <div class="project-links">
            <a href="${p.liveLink}" ${external}>Live Demo ↗</a>
            <a href="${p.codeLink}" ${external}>Code</a>
          </div>
        </div>
      </div>
    </div>
  </article>`).join('');

document.querySelector('#design-projects').innerHTML = projects.filter(p => p.type === 'design').map(p => `
  <button type="button" data-full="${encodeURI(p.image)}">
    <img src="${thumb(p.image)}" ${dims(p.image)} alt="${p.title}">
    <span>${p.title}<small>${p.tags.join(' · ')}</small></span>
  </button>`).join('');

/* ========== Lightbox ========== */
const lightbox = document.querySelector('#lightbox');
document.querySelector('#design-projects').addEventListener('click', e => {
  const card = e.target.closest('button');
  if (!card) return;
  lightbox.querySelector('img').src = card.dataset.full;
  lightbox.showModal();
});
lightbox.addEventListener('click', () => lightbox.close());

/* ========== Mobile menu ========== */
const burger = document.querySelector('#burger');
const links = document.querySelector('#links');
function setMenu(open) {
  links.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.style.overflow = open ? 'hidden' : '';
}
burger.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* ========== Nav background + active section ========== */
const nav = document.querySelector('#nav');
const sections = [...document.querySelectorAll('main section')];
function onScroll() {
  nav.classList.toggle('scrolled', scrollY > 30);
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const current = atEnd ? sections.at(-1) : sections.filter(s => s.getBoundingClientRect().top < innerHeight * 0.4).at(-1);
  links.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.hash === `#${current?.id}`));
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ========== Scroll reveal ========== */
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add('in');
  observer.unobserve(entry.target);
}), { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


/* ========== Hero mouse parallax (ديسكتوب بس) ========== */
if (matchMedia('(pointer: fine) and (min-width: 761px)').matches) {
  const hero = document.querySelector('.hero');
  const layers = hero.querySelectorAll('[data-depth]');
  const move = (x, y) => layers.forEach(layer => {
    layer.style.transition = 'translate .5s ease-out';
    layer.style.setProperty('--x', `${x * layer.dataset.depth}px`);
    layer.style.setProperty('--y', `${y * layer.dataset.depth / 2}px`);
  });
  // الصورة مبتتحركش رأسيًا عشان متبانش فجوة تحتها
  hero.addEventListener('pointermove', e => {
    const box = hero.getBoundingClientRect();
    move((e.clientX - box.left) / box.width * 2 - 1, (e.clientY - box.top) / box.height * 2 - 1);
    hero.querySelector('.hero-portrait').style.setProperty('--y', '0px');
  });
  hero.addEventListener('pointerleave', () => move(0, 0));
}

/* ========== Typing effect (بدل typed.js) ========== */
{
  const roles = ['Back-End Developer', 'Graphic Designer', 'Computer Science Student'];
  const el = document.querySelector('#role');
  let i = 0, length = roles[0].length, deleting = true;
  setTimeout(function start() {
    length -= deleting ? 1 : -1;
    el.textContent = roles[i].slice(0, length) || '\u00a0';
    if (deleting && length === 0) { deleting = false; i = (i + 1) % roles.length; }
    else if (!deleting && length === roles[i].length) { deleting = true; return setTimeout(start, 2200); }
    setTimeout(start, deleting ? 40 : 60);
  }, 2600);
}

document.querySelector('#year').textContent = new Date().getFullYear();
