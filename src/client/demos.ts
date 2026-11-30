/**
 * Démos interactives. Elles appliquent les mêmes règles que l'app (finito-v2/src/engine) :
 * - santé « Aujourd'hui » : 100 % tant que le budget du jour est respecté, −60 points par budget du jour dépassé ;
 * - simulation : ≥ 50 % restant « ça passe », 25–50 % « serré », 0–25 % « très juste », négatif « ça ne passe pas ».
 */
import { formatEUR, parseAmount } from './money';

type Level = 'good' | 'warning' | 'danger';

// Jauges : couleurs de l'app. Textes : variantes plus claires (contraste AA sur les cartes).
const COLORS: Record<Level, string> = { good: '#35A875', warning: '#DDAA4E', danger: '#D9675B' };
const TEXT: Record<Level, string> = { good: '#4fc08d', warning: '#DDAA4E', danger: '#e58378' };

export function todayHealth(spentCents: number, budgetCents: number): number {
  if (budgetCents <= 0) return 0;
  if (spentCents <= budgetCents) return 100;
  const over = (spentCents - budgetCents) / budgetCents;
  return Math.max(0, Math.min(100, Math.round(100 - 60 * over)));
}

export function levelFor(percent: number): Level {
  return percent >= 50 ? 'good' : percent >= 25 ? 'warning' : 'danger';
}

export function healthLabel(percent: number): string {
  if (percent <= 0) return 'Finito';
  if (percent >= 80) return 'En forme';
  if (percent >= 50) return 'Dans le bon';
  if (percent >= 25) return 'Moli anlè sa…';
  return 'Critique';
}

export function initPlayground() {
  const root = document.querySelector<HTMLElement>('[data-playground]');
  if (!root) return;
  const budget = Number(root.dataset.budget);
  const range = root.querySelector<HTMLInputElement>('[data-pg-range]');
  const face = root.querySelector<SVGElement>('[data-face]');
  const label = root.querySelector<HTMLElement>('[data-pg-label]');
  const pct = root.querySelector<HTMLElement>('[data-pg-pct]');
  const amount = root.querySelector<HTMLElement>('[data-pg-amount]');
  const left = root.querySelector<HTMLElement>('[data-pg-left]');
  if (!range || !face || !label || !pct || !amount || !left) return;

  let previous = '';
  const update = () => {
    const spent = Number(range.value);
    const percent = todayHealth(spent, budget);
    const level = levelFor(percent);
    const state = percent <= 0 ? 'finito' : level;
    if (state !== previous) {
      face.classList.remove('face--good', 'face--warning', 'face--danger', 'face--finito');
      face.classList.add(`face--${state}`);
      if (previous) {
        face.classList.remove('is-bump');
        void face.getBoundingClientRect();
        face.classList.add('is-bump');
      }
      previous = state;
    }
    label.textContent = healthLabel(percent);
    label.style.color = TEXT[level];
    pct.textContent = `${percent} %`;
    pct.style.color = TEXT[level];
    amount.textContent = formatEUR(spent);
    range.setAttribute('aria-valuetext', `${formatEUR(spent)} dépensés, santé ${percent} %, ${healthLabel(percent)}`);
    range.style.setProperty('--fill', `${(spent / Number(range.max)) * 100}%`);
    left.textContent = spent <= budget ? `Il te reste ${formatEUR(budget - spent)}` : `Dépassé de ${formatEUR(spent - budget)}`;
    left.classList.toggle('neg', spent > budget);
  };
  range.addEventListener('input', update);
  update();
}

export function initSimulator() {
  const form = document.querySelector<HTMLFormElement>('[data-simulator]');
  if (!form) return;
  const available = Number(form.dataset.available);
  const inputs = Array.from(form.querySelectorAll<HTMLInputElement>('[data-sim-input]'));
  const after = form.querySelector<HTMLElement>('[data-sim-after]');
  const verdict = form.querySelector<HTMLElement>('[data-sim-verdict]');
  const segments = Array.from(form.querySelectorAll<HTMLElement>('.segments i'));
  if (!after || !verdict) return;

  form.addEventListener('submit', (e) => e.preventDefault());

  const update = () => {
    let total = 0;
    let invalid = false;
    let count = 0;
    for (const input of inputs) {
      const cents = parseAmount(input.value);
      const bad = cents === null;
      input.setAttribute('aria-invalid', String(bad));
      input.closest('.field')?.classList.toggle('is-invalid', bad);
      if (bad) invalid = true;
      else if (cents > 0) {
        total += cents;
        count += 1;
      }
    }
    const rest = available - total;
    const percent = available > 0 ? Math.max(0, Math.min(100, Math.round((rest / available) * 100))) : 0;
    const level: Level = rest < 0 ? 'danger' : levelFor(percent);
    after.textContent = formatEUR(rest);
    after.style.color = count ? TEXT[level] : '';
    const filled = Math.round((percent / 100) * segments.length);
    segments.forEach((seg, i) => {
      seg.style.background = i < filled ? COLORS[level] : '';
    });

    let message: string;
    if (invalid) message = 'Montant invalide, par exemple 12,50';
    else if (count === 0) message = 'Ajoute un montant pour voir l’effet sur ton budget.';
    else if (rest < 0) message = `Ça ne passe pas : il manque ${formatEUR(-rest)}`;
    else if (percent >= 50) message = `Ça passe : il te reste ${percent} % de ton budget`;
    else if (percent >= 25) message = `Ça passe, mais c’est serré : il te reste ${percent} % de ton budget`;
    else message = `Très juste : il ne te reste que ${percent} % de ton budget`;
    verdict.textContent = message;
    verdict.style.color = invalid ? TEXT.danger : count ? TEXT[level] : '';
  };
  inputs.forEach((input) => input.addEventListener('input', update));
}
