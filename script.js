
/* ── HAMBURGER MENU ── */
const burger = document.getElementById('hamburger');
const mobNav = document.getElementById('mob-nav');

burger.addEventListener('click', () => {
    const open = burger.classList.toggle('open');
    mobNav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    mobNav.setAttribute('aria-hidden', String(!open));
});

document.querySelectorAll('.mob-close').forEach(el =>
    el.addEventListener('click', () => {
        burger.classList.remove('open');
        mobNav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        mobNav.setAttribute('aria-hidden', 'true');
    })
);

/* ── CAROUSEL (active only when plans-container is flex/scroll) ── */
const container = document.getElementById('plans-container');
const prevBtn = document.getElementById('c-prev');
const nextBtn = document.getElementById('c-next');
const dots = document.querySelectorAll('.c-dot');
const TOTAL = 3;
let current = 0;

function cardWidth() {
    const c = container.querySelector('.plan-card');
    if (!c) return 0;
    const gap = parseFloat(getComputedStyle(container).gap) || 18;
    return c.offsetWidth + gap;
}

function isCarousel() {
    return getComputedStyle(container).overflowX === 'auto';
}

function syncDots() {
    const cw = cardWidth();
    if (cw > 0) current = Math.round(container.scrollLeft / cw);
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
    if (prevBtn) prevBtn.disabled = current === 0;
    if (nextBtn) nextBtn.disabled = current >= TOTAL - 1;
}

function goTo(idx) {
    if (!isCarousel()) return;
    current = Math.max(0, Math.min(TOTAL - 1, idx));
    container.scrollTo({ left: cardWidth() * current, behavior: 'smooth' });
    syncDots();
}

prevBtn && prevBtn.addEventListener('click', () => goTo(current - 1));
nextBtn && nextBtn.addEventListener('click', () => goTo(current + 1));
dots.forEach(d => d.addEventListener('click', () => goTo(Number(d.dataset.i))));

/* sync dots on native finger-scroll */
let scrollTimer;
container.addEventListener('scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(syncDots, 80);
}, { passive: true });

syncDots();

/* recalculate on resize (e.g. orientation change) */
window.addEventListener('resize', () => {
    current = 0;
    if (isCarousel()) container.scrollTo({ left: 0, behavior: 'instant' });
    syncDots();
});

/* ── SCROLL REVEAL ── */
const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            revealObs.unobserve(e.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));
