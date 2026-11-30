/**
 * Repères de lecture :
 * - onglets de l'accueil (un téléphone, trois écrans) ;
 * - barre des chapitres de la page Fonctionnalités, qui indique où on en est ;
 * - ouverture automatique d'une fonctionnalité quand on arrive sur son ancre (#budget-du-jour…).
 */

export function initAppTabs() {
  const root = document.querySelector<HTMLElement>('[data-apptabs]');
  if (!root) return;
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const screens = Array.from(root.querySelectorAll<HTMLElement>('[data-screen]'));
  const panel = root.querySelector<HTMLElement>('[role="tabpanel"]');
  const phone = root.querySelector<HTMLElement>('[data-apptabs-phone]');
  const caption = root.querySelector<HTMLElement>('[data-apptabs-caption]');
  const link = root.querySelector<HTMLAnchorElement>('[data-apptabs-link]');

  const select = (index: number, focus = false) => {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && focus) tab.focus();
    });
    screens.forEach((screen, i) => screen.classList.toggle('is-active', i === index));
    const tab = tabs[index];
    panel?.setAttribute('aria-labelledby', tab.id);
    if (phone && tab.dataset.label) phone.setAttribute('aria-label', tab.dataset.label);
    if (caption) caption.textContent = tab.querySelector('small')?.textContent ?? '';
    if (link && tab.dataset.link) link.href = tab.dataset.link;
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', (event) => {
      const keys: Record<string, number> = {
        ArrowRight: i + 1,
        ArrowDown: i + 1,
        ArrowLeft: i - 1,
        ArrowUp: i - 1,
        Home: 0,
        End: tabs.length - 1,
      };
      if (!(event.key in keys)) return;
      event.preventDefault();
      select((keys[event.key] + tabs.length) % tabs.length, true);
    });
  });
}

export function initChapterBar() {
  const bar = document.querySelector<HTMLElement>('[data-chapter-bar]');
  if (!bar || !('IntersectionObserver' in window)) return;
  const links = new Map(
    Array.from(bar.querySelectorAll<HTMLAnchorElement>('[data-chapter-link]')).map((a) => [a.dataset.chapterLink!, a]),
  );
  const visible = new Map<string, number>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      // Chapitre actif : celui qui occupe le plus l'écran.
      let current = '';
      let best = 0;
      for (const [id, ratio] of visible) {
        if (ratio > best) {
          best = ratio;
          current = id;
        }
      }
      links.forEach((a, id) => {
        if (id === current) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    },
    { threshold: [0, 0.1, 0.25, 0.5, 0.75], rootMargin: '-120px 0px -30% 0px' },
  );
  document.querySelectorAll<HTMLElement>('[data-chapter]').forEach((section) => observer.observe(section));
}

/** Une ancre qui vise une fonctionnalité repliée l'ouvre. */
export function initHashDetails() {
  const open = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const target = document.getElementById(id);
    if (target instanceof HTMLDetailsElement && !target.open) {
      target.open = true;
      requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
    }
  };
  open();
  window.addEventListener('hashchange', open);
}
