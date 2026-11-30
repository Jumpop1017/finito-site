/**
 * Reproductions des écrans de l'app FINITO (palette, typographie, composants et données d'exemple
 * repris du code de finito-v2). Elles servent d'illustrations ; des captures réelles peuvent les
 * remplacer à tout moment (voir README, « Remplacer les maquettes par des captures »).
 */
import type { ReactNode } from 'react';

import { formatEUR, sample } from '../lib/format';
import { Icon, type IconName } from './Icon';

export type Level = 'good' | 'warning' | 'danger';

export const levelColor: Record<Level, string> = {
  good: '#35A875',
  warning: '#DDAA4E',
  danger: '#D9675B',
};

/** Variantes plus claires pour le texte : contraste AA garanti sur les cartes. */
export const levelText: Record<Level, string> = {
  good: '#4fc08d',
  warning: '#DDAA4E',
  danger: '#e58378',
};

/* ------------------------------------------------------------------ */
/* Anneau « liquide » du budget du jour                                */
/* ------------------------------------------------------------------ */

export function LiquidRing({
  size = 210,
  stroke = 11,
  ratio,
  level = 'good',
  children,
  id,
}: {
  size?: number;
  stroke?: number;
  ratio: number;
  level?: Level;
  children?: ReactNode;
  id: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const inner = r - stroke / 2 - 6;
  const color = levelColor[level];
  // Hauteur du liquide : 0 en bas, 1 en haut du cercle intérieur.
  const top = size / 2 + inner - 2 * inner * ratio;
  const wave = (y: number) =>
    `M0 ${y} q ${size / 8} -9 ${size / 4} 0 t ${size / 4} 0 t ${size / 4} 0 t ${size / 4} 0 t ${size / 4} 0 t ${size / 4} 0 t ${size / 4} 0 t ${size / 4} 0 V ${size} H 0 Z`;
  return (
    <div className="ring" style={{ width: size, height: size }} data-ring>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={`clip-${id}`}>
            <circle cx={size / 2} cy={size / 2} r={inner} />
          </clipPath>
          <linearGradient id={`liquid-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.55" />
            <stop offset="1" stopColor={color} stopOpacity="0.18" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={inner} fill="rgba(41,68,56,0.55)" />
        <g clipPath={`url(#clip-${id})`}>
          <path className="ring__wave ring__wave--back" d={wave(top + 4)} fill={color} fillOpacity="0.16" />
          <path className="ring__wave" d={wave(top)} fill={`url(#liquid-${id})`} />
        </g>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(214,197,163,0.14)" strokeWidth={stroke} />
        <circle
          className="ring__arc"
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${c} ${c}`}
          style={{ ['--ring-c' as string]: c, ['--ring-offset' as string]: c * (1 - ratio) }}
          strokeDashoffset={c * (1 - ratio)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="ring__content">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Visage de la santé du budget                                       */
/* ------------------------------------------------------------------ */

export function PixelFace({ level, size = 52, finito = false, className }: { level: Level; size?: number; finito?: boolean; className?: string }) {
  // Couleur et expression pilotées par le CSS (classes face--good/warning/danger/finito) :
  // la démo interactive de l'accueil peut ainsi changer d'humeur sans redessiner le visage.
  return (
    <svg
      className={['face', `face--${finito ? 'finito' : level}`, className].filter(Boolean).join(' ')}
      width={size}
      height={size}
      viewBox="0 0 52 52"
      aria-hidden="true"
      focusable="false"
      data-face
    >
      <circle className="face__bg" cx="26" cy="26" r="26" />
      <g className="face__features" strokeLinecap="round" strokeWidth="3.4">
        <g className="face__eyes face__eyes--open">
          <ellipse cx="19.5" cy="22" rx="3.4" ry="4" />
          <ellipse cx="32.5" cy="22" rx="3.4" ry="4" />
        </g>
        <path className="face__eyes face__eyes--cross" d="M16 18.5l7 7m0-7-7 7M29 18.5l7 7m0-7-7 7" />
        <path className="face__mouth face__mouth--good" d="M17 30.5c2.4 4.2 15.6 4.2 18 0" />
        <path className="face__mouth face__mouth--warning" d="M19 33h14" />
        <path className="face__mouth face__mouth--danger" d="M17 35.5c2.4-4.2 15.6-4.2 18 0" />
        <path className="face__mouth face__mouth--finito" d="M16 34c2-2.6 4-2.6 6.6 0s4.4 2.6 6.8 0 4.6-2.6 6.6 0" />
      </g>
    </svg>
  );
}

/** Santé du budget : visage dans une jauge circulaire, libellé et pourcentage. */
export function HealthCard({ percent, level, label }: { percent: number; level: Level; label: string }) {
  const size = 72;
  const r = 33;
  const c = 2 * Math.PI * r;
  return (
    <div className="app-card health-card">
      <div className="health-card__gauge">
        <svg width={size} height={size} viewBox="0 0 72 72" aria-hidden="true" focusable="false">
          <circle cx="36" cy="36" r={r} fill="none" stroke="rgba(214,197,163,0.14)" strokeWidth="5" />
          <circle
            cx="36"
            cy="36"
            r={r}
            fill="none"
            stroke={levelColor[level]}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={`${c} ${c}`}
            strokeDashoffset={c * (1 - percent / 100)}
            transform="rotate(-90 36 36)"
          />
        </svg>
        <PixelFace level={level} size={50} className="health-card__face" />
      </div>
      <div className="health-card__text">
        <span className="hud">Santé du budget</span>
        <strong style={{ color: levelText[level] }}>{label}</strong>
      </div>
      <span className="health-card__pct num" style={{ color: levelText[level] }}>
        {percent} %
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Téléphone                                                          */
/* ------------------------------------------------------------------ */

export function PhoneFrame({ children, label, className }: { children: ReactNode; label: string; className?: string }) {
  return (
    <figure className={['phone', className].filter(Boolean).join(' ')} role="img" aria-label={label}>
      <div className="phone__screen" aria-hidden="true">
        <div className="phone__island" />
        <div className="phone__status">
          <span className="num">9:41</span>
          <span className="phone__status-icons">
            <i />
            <i />
            <i />
          </span>
        </div>
        {children}
      </div>
    </figure>
  );
}

function TabBar({ active }: { active: 'today' | 'month' | 'simulate' }) {
  const items: { key: typeof active; label: string; icon: IconName }[] = [
    { key: 'today', label: 'Aujourd’hui', icon: 'home' },
    { key: 'month', label: 'Mois', icon: 'calendar' },
    { key: 'simulate', label: 'Simuler', icon: 'scale' },
  ];
  return (
    <div className="app-tabbar">
      <div className="app-tabbar__pill">
        {items.map((item) => (
          <span key={item.key} className={item.key === active ? 'is-active' : undefined}>
            <Icon name={item.icon} size={18} />
            {item.label}
          </span>
        ))}
      </div>
      <span className="app-tabbar__plus">
        <Icon name="plus" size={22} />
      </span>
    </div>
  );
}

function Row({ icon, title, subtitle, right }: { icon?: IconName; title: string; subtitle?: string; right?: ReactNode }) {
  return (
    <div className="app-row">
      {icon ? (
        <span className="app-row__icon">
          <Icon name={icon} size={17} />
        </span>
      ) : null}
      <span className="app-row__text">
        <strong>{title}</strong>
        {subtitle ? <small>{subtitle}</small> : null}
      </span>
      {right}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Écran « Aujourd'hui »                                               */
/* ------------------------------------------------------------------ */

export function TodayScreen({ id = 'today' }: { id?: string }) {
  const ratio = sample.remainingTodayCents / sample.dailyBudgetCents;
  return (
    <div className="app-screen">
      <div className="app-head">
        <div>
          <p className="app-greeting">
            Bonjour <span aria-hidden="true">☀️</span>
          </p>
          <p className="app-sub">
            {sample.todayLabel}
            <span className="app-chip">
              <i style={{ background: '#35A875' }} />
              Perso
              <Icon name="chevronDown" size={12} />
            </span>
          </p>
        </div>
        <span className="app-iconbtn">
          <Icon name="settings" size={16} />
        </span>
      </div>

      <div className="app-hero">
        <span className="hud hud--accent">Budget du jour</span>
        <div className="app-hero__ring">
          <LiquidRing id={id} size={176} stroke={10} ratio={ratio}>
            <small>Il te reste</small>
            <strong className="num">{formatEUR(sample.remainingTodayCents)}</strong>
            <small>sur {formatEUR(sample.dailyBudgetCents)}</small>
          </LiquidRing>
        </div>
        <div className="app-stats">
          <span>
            <i className="hud">Prévu</i>
            <b className="num">{formatEUR(sample.dailyBudgetCents)}</b>
          </span>
          <span>
            <i className="hud">Dépensé</i>
            <b className="num neg">{formatEUR(sample.spentTodayCents)}</b>
          </span>
          <span>
            <i className="hud">Économisé</i>
            <b className="num pos">{formatEUR(sample.savedCents)}</b>
          </span>
        </div>
        <div className="app-tomorrow">
          <Icon name="trendingUp" size={16} />
          <span>Dès demain</span>
          <b className="num">{formatEUR(sample.tomorrowDailyCents)}</b>
          <small>/ jour</small>
        </div>
      </div>

      <HealthCard percent={sample.healthPercent} level="good" label="En forme" />

      <div className="app-card">
        <Row
          icon="calendar"
          title="D’ici la paie"
          subtitle={`${sample.payLabel} · 7 jours`}
          right={<b className="num">{formatEUR(sample.availableUntilPayCents)}</b>}
        />
      </div>
      <TabBar active="today" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Écran « Simuler »                                                   */
/* ------------------------------------------------------------------ */

export function SimulateScreen() {
  const total = 8900 + 3200;
  const after = sample.availableUntilPayCents - total;
  const pct = Math.round((after / sample.availableUntilPayCents) * 100);
  return (
    <div className="app-screen">
      <p className="app-title">Simuler</p>
      <div className="app-card app-card--glow">
        <span className="hud hud--accent">Budget avant achat</span>
        <strong className="app-big num">{formatEUR(sample.availableUntilPayCents)}</strong>
        <small className="app-muted">Jusqu’à la paie du {sample.payLabel}</small>
      </div>
      <div className="app-label-row">
        <span className="hud">Tes achats</span>
        <small className="app-muted">2 achats</small>
      </div>
      <div className="app-input">
        <span>Baskets</span>
        <b className="num">89,00 €</b>
      </div>
      <div className="app-input">
        <span>Resto</span>
        <b className="num">32,00 €</b>
      </div>
      <div className="app-add">
        <Icon name="plus" size={16} /> Ajouter un achat
      </div>
      <div className="app-card">
        <div className="app-result">
          <span className="hud">Reste après achat</span>
          <b className="num pos">{formatEUR(after)}</b>
        </div>
        <Segments ratio={pct / 100} color={levelColor.good} />
        <p className="app-verdict" style={{ color: levelText.good }}>
          Ça passe : il te reste {pct} % de ton budget
        </p>
      </div>
      <TabBar active="simulate" />
    </div>
  );
}

export function Segments({ ratio, color, count = 20 }: { ratio: number; color: string; count?: number }) {
  const filled = Math.round(ratio * count);
  return (
    <div className="segments" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i key={i} style={i < filled ? { background: color } : undefined} />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Écran « Mois » — calendrier                                         */
/* ------------------------------------------------------------------ */

const NOVEMBER_EVENTS: Record<number, ('expense' | 'charge' | 'upcoming' | 'income')[]> = {
  2: ['expense'],
  3: ['expense', 'charge'],
  5: ['income', 'charge'],
  7: ['expense'],
  8: ['expense'],
  10: ['charge'],
  12: ['expense'],
  14: ['expense', 'expense'],
  15: ['charge'],
  18: ['expense'],
  20: ['income'],
  21: ['expense'],
  22: ['expense'],
  24: ['expense', 'charge'],
  26: ['expense'],
  28: ['expense'],
  29: ['expense'],
};

const EVENT_COLORS = { expense: '#D9675B', charge: '#D6C5A3', upcoming: '#DDAA4E', income: '#35A875' } as const;

export function MonthScreen() {
  // Novembre 2026 commence un dimanche : 6 cases vides en tête (semaine du lundi).
  const cells: (number | null)[] = [...Array(6).fill(null), ...Array.from({ length: 30 }, (_, i) => i + 1)];
  return (
    <div className="app-screen">
      <p className="app-title">Mois</p>
      <div className="app-segmented">
        <span className="is-active">Calendrier</span>
        <span>Historique</span>
        <span>Charges</span>
        <span>Revenus</span>
      </div>
      <div className="app-card app-month-stats">
        <span>
          <i className="hud">Dépensé</i>
          <b className="num neg">612,40 €</b>
        </span>
        <span>
          <i className="hud">Prélevé</i>
          <b className="num acc">748,90 €</b>
        </span>
        <span>
          <i className="hud">Programmé</i>
          <b className="num warn">54,00 €</b>
        </span>
      </div>
      <div className="app-card app-cal">
        <div className="app-cal__head">
          <b>novembre 2026</b>
        </div>
        <div className="app-cal__grid">
          {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
            <span key={i} className="app-cal__dow">
              {d}
            </span>
          ))}
          {cells.map((day, i) =>
            day === null ? (
              <span key={`e${i}`} />
            ) : (
              <span key={day} className={['app-cal__day', day === 29 ? 'is-today' : ''].join(' ')}>
                <b className="num">{day}</b>
                <span className="app-cal__dots">
                  {(NOVEMBER_EVENTS[day] ?? []).slice(0, 3).map((kind, k) => (
                    <i key={k} style={{ background: EVENT_COLORS[kind] }} />
                  ))}
                </span>
              </span>
            ),
          )}
        </div>
      </div>
      <span className="hud app-section-label">À venir · 30 jours</span>
      <div className="app-card">
        <Row icon="phone" title="Forfait mobile" subtitle="1 déc. · Prélèvement" right={<b className="num">15,99 €</b>} />
        <Row icon="shield" title="Assurance auto" subtitle="3 déc. · Prélèvement" right={<b className="num">38,01 €</b>} />
        <Row icon="wallet" title="Salaire · ta paie" subtitle="5 déc. · Revenu prévu" right={<b className="num pos">+1 850,00 €</b>} />
      </div>
      <TabBar active="month" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Petites cartes d'interface (pages Fonctionnalités)                 */
/* ------------------------------------------------------------------ */

export function MiniCard({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={['app-card', 'mini', className].filter(Boolean).join(' ')}>{children}</div>;
}

export function ExpenseSheet() {
  const cats = ['Courses', 'Transport', 'Loisirs', 'Santé', 'Shopping', 'Autres'];
  return (
    <MiniCard className="sheet">
      <div className="app-segmented app-segmented--2">
        <span className="is-active">Dépense</span>
        <span>Revenu</span>
      </div>
      <strong className="app-big num center">9,30 €</strong>
      <div className="chips">
        {cats.map((c) => (
          <span key={c} className={c === 'Courses' ? 'is-active' : undefined}>
            {c}
          </span>
        ))}
      </div>
      <div className="sheet__preview">
        <span>
          Il te restera aujourd’hui <b className="num">15,20 €</b>
        </span>
        <span>
          Dès demain <b className="num">42,08 € / jour</b>
        </span>
      </div>
      <span className="app-button">Enregistrer</span>
    </MiniCard>
  );
}

export function ChargesCard() {
  const rows: { icon: IconName; title: string; sub: string; amount: string }[] = [
    { icon: 'home', title: 'Loyer', sub: 'Mensuel · prochain le 1 déc.', amount: '620,00 €' },
    { icon: 'play', title: 'Streaming', sub: 'Mensuel · prochain le 12 déc.', amount: '13,49 €' },
    { icon: 'shield', title: 'Assurance auto', sub: 'Mensuel · prochain le 3 déc.', amount: '38,01 €' },
    { icon: 'flash', title: 'Électricité', sub: 'Trimestriel · prochain le 15 janv.', amount: '186,00 €' },
  ];
  return (
    <MiniCard>
      <span className="hud hud--accent">Charges fixes · par mois</span>
      <strong className="app-big num">733,50 €</strong>
      <div className="mini__rows">
        {rows.map((r) => (
          <Row key={r.title} icon={r.icon} title={r.title} subtitle={r.sub} right={<b className="num">{r.amount}</b>} />
        ))}
      </div>
    </MiniCard>
  );
}

export function IncomesCard() {
  return (
    <MiniCard>
      <span className="hud hud--accent">Prochaine paie</span>
      <strong className="app-big num">ven. 5 déc.</strong>
      <small className="app-muted">Salaire · 1 850,00 € prévus. Ton budget est réparti jusqu’à cette date.</small>
      <div className="mini__rows">
        <Row icon="wallet" title="Salaire · ta paie" subtitle="Prochain : 5 déc. (date choisie)" right={<b className="num pos">1 850,00 €</b>} />
        <Row icon="gift" title="Remboursement" subtitle="27 nov. · ponctuel" right={<b className="num pos">+24,00 €</b>} />
      </div>
    </MiniCard>
  );
}

export function HistoryCard() {
  return (
    <MiniCard>
      <div className="app-search">
        <Icon name="search" size={16} /> Rechercher
      </div>
      <div className="chips chips--small">
        <span className="is-active">Tout</span>
        <span>Dépenses</span>
        <span>Prélèvements</span>
        <span>Revenus</span>
      </div>
      <div className="mini__day">
        <span className="hud">dim. 29 nov.</span>
        <b className="num neg">−13,50 €</b>
      </div>
      <div className="mini__rows">
        <Row title="Marché" subtitle="Courses · 10 h 12" right={<b className="num neg">−9,30 €</b>} />
        <Row title="Café" subtitle="Loisirs · 8 h 45" right={<b className="num neg">−4,20 €</b>} />
      </div>
      <div className="mini__day">
        <span className="hud">sam. 28 nov.</span>
        <b className="num neg">−27,80 €</b>
      </div>
      <div className="mini__rows">
        <Row title="Carburant" subtitle="Transport · 18 h 03" right={<b className="num neg">−27,80 €</b>} />
      </div>
    </MiniCard>
  );
}

export function ProfilesCard() {
  const profiles = [
    { name: 'Perso', color: '#35A875', active: true },
    { name: 'Couple', color: '#DDAA4E', active: false },
    { name: 'Pro', color: '#7fb3d5', active: false },
  ];
  return (
    <MiniCard>
      <span className="hud hud--accent">Profils · 3 au plus</span>
      <div className="mini__rows">
        {profiles.map((p) => (
          <div key={p.name} className={['profile-row', p.active ? 'is-active' : ''].join(' ')}>
            <i style={{ background: p.color }} />
            <strong>{p.name}</strong>
            {p.active ? <small>Actif</small> : <small>Son propre budget</small>}
          </div>
        ))}
      </div>
    </MiniCard>
  );
}

export function BankCard({ soon }: { soon: boolean }) {
  return (
    <MiniCard>
      <div className="bank-card__head">
        <span className="app-row__icon">
          <Icon name="bank" size={18} />
        </span>
        <span>
          <strong>Ma banque</strong>
          <small className="app-muted">{soon ? 'Bientôt disponible' : 'Connectée · synchro à l’ouverture'}</small>
        </span>
      </div>
      <div className="mini__rows">
        <Row title="Solde en banque" right={<b className="num">412,30 €</b>} />
        <Row title="À venir (cartes pas encore débitées)" right={<b className="num neg">−92,30 €</b>} />
        <Row title="Solde utilisé par FINITO" right={<b className="num">320,00 €</b>} />
      </div>
    </MiniCard>
  );
}

export function CalcCard() {
  const lines: [string, string, string?][] = [
    ['Argent au début de la journée', '320,00 €'],
    ['Prélèvements avant la paie', '−54,00 €', 'neg'],
    ['Disponible ce matin', '266,00 €'],
    ['Jours jusqu’à la paie (incluse)', '÷ 7'],
    ['Budget du jour', '38,00 €', 'pos'],
  ];
  return (
    <MiniCard>
      <span className="hud hud--accent">Comment c’est calculé ?</span>
      <div className="calc">
        {lines.map(([label, value, tone]) => (
          <div key={label} className="calc__line">
            <span>{label}</span>
            <b className={['num', tone].filter(Boolean).join(' ')}>{value}</b>
          </div>
        ))}
      </div>
    </MiniCard>
  );
}

export function TomorrowCard() {
  return (
    <MiniCard>
      <span className="hud hud--accent">Le budget s’ajuste tout seul</span>
      <div className="tomorrow-compare">
        <div>
          <small className="app-muted">Petite journée</small>
          <div className="app-tomorrow app-tomorrow--up">
            <Icon name="trendingUp" size={16} />
            <span>Dès demain</span>
            <b className="num">42,08 €</b>
            <small>/ jour</small>
          </div>
        </div>
        <div>
          <small className="app-muted">Journée trop dépensière</small>
          <div className="app-tomorrow app-tomorrow--down">
            <Icon name="trendingDown" size={16} />
            <span>Dès demain</span>
            <b className="num">31,00 €</b>
            <small>/ jour</small>
          </div>
        </div>
      </div>
    </MiniCard>
  );
}
