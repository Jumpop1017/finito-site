/**
 * Interactions du site. Le contenu est déjà dans le HTML : ce script ne fait qu'ajouter
 * les animations, le menu mobile, les démos interactives et l'envoi du formulaire.
 * Tout est désactivé ou allégé si l'utilisateur a demandé à réduire les animations.
 */
import { initContactForm } from './contact';
import { initPlayground, initSimulator } from './demos';
import { formatEUR } from './money';
import { initAppTabs, initChapterBar, initHashDetails } from './navigation';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const $$ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T & Element>(selector)) as T[];

/* ------------------------------------------------------------------ */
/* En-tête : état « défilé » et menu mobile                            */
/* ------------------------------------------------------------------ */

function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const toggle = header.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = header.querySelector<HTMLElement>('[data-menu]');
  if (!toggle || !menu) return;
  const label = toggle.querySelector('.sr-only');

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    if (label) label.textContent = open ? 'Fermer le menu' : 'Ouvrir le menu';
    document.documentElement.classList.toggle('menu-open', open);
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add('is-open'));
      menu.querySelector<HTMLElement>('a')?.focus();
    } else {
      menu.classList.remove('is-open');
      const done = () => {
        if (!menu.classList.contains('is-open')) menu.hidden = true;
      };
      if (reduceMotion) done();
      else setTimeout(done, 320);
    }
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  menu.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) setOpen(false);
  });
  // Le menu se referme si l'écran repasse en grand format.
  window.matchMedia('(min-width: 900px)').addEventListener('change', (e) => {
    if (e.matches) setOpen(false);
  });
}

/* ------------------------------------------------------------------ */
/* Apparitions au défilement                                           */
/* ------------------------------------------------------------------ */

function initReveal() {
  const items = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    $$('[data-count]').forEach((el) => el.setAttribute('data-counted', ''));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add('is-in');
        observer.unobserve(el);
        $$<HTMLElement>('[data-count]', el).forEach(countUp);
        if (el.hasAttribute('data-count')) countUp(el);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  items.forEach((el) => observer.observe(el));
}

/** Les montants défilent jusqu'à leur valeur, une seule fois. */
function countUp(el: HTMLElement) {
  if (el.hasAttribute('data-counted')) return;
  el.setAttribute('data-counted', '');
  const target = Number(el.dataset.count);
  if (!Number.isFinite(target)) return;
  const final = el.textContent;
  const duration = 900;
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = t < 1 ? formatEUR(Math.round(target * eased)) : final;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ------------------------------------------------------------------ */
/* Parallaxe discrète                                                  */
/* ------------------------------------------------------------------ */

function initParallax() {
  if (reduceMotion) return;
  const items = $$<HTMLElement>('[data-parallax]').map((el) => ({ el, speed: Number(el.dataset.parallax) || 0 }));
  if (!items.length) return;
  const small = window.matchMedia('(max-width: 767px)');
  let ticking = false;

  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    const factor = small.matches ? 0.35 : 1;
    for (const { el, speed } of items) {
      // La position de référence est celle du parent : la transformation de l'élément ne la fausse pas.
      const rect = (el.parentElement ?? el).getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > vh + 200) continue;
      const offset = (rect.top + rect.height / 2 - vh / 2) * speed * factor;
      el.style.setProperty('--py', `${offset.toFixed(1)}px`);
    }
  };
  const request = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  update();
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
}

/* ------------------------------------------------------------------ */
/* Le téléphone du héros suit légèrement la souris                     */
/* ------------------------------------------------------------------ */

function initTilt() {
  if (reduceMotion || !finePointer) return;
  for (const zone of $$<HTMLElement>('[data-tilt]')) {
    let frame = 0;
    zone.addEventListener('pointermove', (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = zone.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        zone.style.setProperty('--tx', x.toFixed(3));
        zone.style.setProperty('--ty', y.toFixed(3));
      });
    });
    zone.addEventListener('pointerleave', () => {
      zone.style.setProperty('--tx', '0');
      zone.style.setProperty('--ty', '0');
    });
  }
}

/* ------------------------------------------------------------------ */

function init() {
  initHeader();
  initReveal();
  initParallax();
  initTilt();
  initPlayground();
  initSimulator();
  initContactForm();
  initAppTabs();
  initChapterBar();
  initHashDetails();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
