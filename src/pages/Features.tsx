import type { ReactNode } from 'react';

import {
  BankCard,
  CalcCard,
  ChargesCard,
  ExpenseSheet,
  HealthCard,
  HistoryCard,
  IncomesCard,
  MonthScreen,
  ProfilesCard,
  Segments,
  SimulateScreen,
  TodayScreen,
  TomorrowCard,
  levelColor,
} from '../components/AppUI';
import { Icon, type IconName } from '../components/Icon';
import { MoreLink, PageHero } from '../components/Layout';
import { StoreButtons } from '../components/StoreButtons';
import { config } from '../config';
import { formatEUR, sample } from '../lib/format';

const soon = config.bankSync === 'soon';

interface Feature {
  id: string;
  icon: IconName;
  title: string;
  /** Une ligne, visible sans ouvrir. */
  short: string;
  badge?: string;
  description: string;
  problem: string;
  benefit: string;
  details?: string[];
  visual?: ReactNode;
}

interface Chapter {
  id: string;
  number: number;
  tab: string;
  title: string;
  lead: string;
  screen: ReactNode;
  screenLabel: string;
  features: Feature[];
  extra?: ReactNode;
}

const CHAPTERS: Chapter[] = [
  {
    id: 'aujourdhui',
    number: 1,
    tab: 'Aujourd’hui',
    title: 'Ton budget du jour, d’un coup d’œil.',
    lead: 'L’écran que tu ouvres le plus : combien tu peux dépenser aujourd’hui, et comment va ton budget.',
    screen: <TodayScreen id="chap-today" />,
    screenLabel: 'Écran Aujourd’hui : il te reste 24,50 € sur 38,00 €, santé du budget en forme.',
    features: [
      {
        id: 'budget-du-jour',
        icon: 'wallet',
        title: 'Budget du jour',
        short: 'Ce que tu peux dépenser aujourd’hui.',
        description:
          'Ton argent au début de la journée, moins les prélèvements prévus avant ta paie, divisé par le nombre de jours jusqu’à la paie (jour de paie inclus). Il reste fixe toute la journée et se vide au fil de tes dépenses.',
        problem: 'Ton solde ne tient pas compte des prélèvements à venir ni des jours qui restent.',
        benefit: 'Tu sais tout de suite si tu peux te faire plaisir, sans calcul de tête.',
        details: ['Les revenus à venir ne sont comptés qu’une fois reçus, par prudence'],
        visual: <CalcCard />,
      },
      {
        id: 'des-demain',
        icon: 'trendingUp',
        title: 'Dès demain',
        short: 'Le budget se rééquilibre tout seul.',
        description:
          'Dépense plus que prévu, et la différence est répartie sur les jours suivants. Dépense moins, et elle leur est redonnée. La ligne « Dès demain » affiche ton nouveau budget par jour.',
        problem: 'Un gros achat en début de mois peut ruiner les semaines suivantes sans qu’on le voie.',
        benefit: 'Tu vois l’effet d’une dépense sur les jours qui viennent.',
        visual: <TomorrowCard />,
      },
      {
        id: 'sante',
        icon: 'smile',
        title: 'Santé du budget',
        short: 'Une note et un visage qui résument ta situation.',
        description:
          'Une note de 0 à 100 % qui tient compte de ton rythme depuis la paie, de tes habitudes des 30 derniers jours et de tes dépassements du jour. Vert à partir de 50 %, orange de 25 à 50 %, rouge en dessous.',
        problem: 'Un chiffre seul ne dit pas si la tendance est bonne.',
        benefit: 'Tu repères un dérapage avant qu’il devienne un problème.',
        visual: (
          <div className="stack">
            <HealthCard percent={86} level="good" label="En forme" />
            <HealthCard percent={38} level="warning" label="Moli anlè sa…" />
          </div>
        ),
      },
      {
        id: 'depenses',
        icon: 'plus',
        title: 'Ajout rapide',
        short: 'Une dépense notée en trois gestes.',
        description:
          'Le bouton « + » : un montant, une catégorie (Courses, Transport, Loisirs, Santé, Shopping, Autres), et c’est enregistré. Avant de valider, tu vois ce qu’il te restera aujourd’hui et ton budget dès demain.',
        problem: 'Noter ses dépenses est fastidieux, alors on arrête.',
        benefit: 'Le suivi devient un réflexe de quelques secondes.',
        details: [
          'Alerte quand une dépense ressemble à une charge fixe déjà comptée',
          'Une erreur ? Retire l’opération, tout se recalcule',
        ],
        visual: <ExpenseSheet />,
      },
      {
        id: 'transparence',
        icon: 'book',
        title: 'Comment c’est calculé ?',
        short: 'Le détail du calcul, avec tes vrais chiffres.',
        description:
          'Un lien sous le budget du jour ouvre le détail du calcul. Un manuel d’utilisation complet est aussi intégré à l’app.',
        problem: 'Les applis de budget donnent des chiffres sans expliquer d’où ils viennent.',
        benefit: 'Tu comprends chaque euro de ton budget, et tu peux lui faire confiance.',
      },
    ],
  },
  {
    id: 'mois',
    number: 2,
    tab: 'Mois',
    title: 'Ton mois, jour par jour.',
    lead: 'Tout ce qui entre et sort : charges fixes, revenus, calendrier et historique.',
    screen: <MonthScreen />,
    screenLabel: 'Écran Mois : calendrier de novembre et échéances à venir.',
    features: [
      {
        id: 'calendrier',
        icon: 'calendar',
        title: 'Calendrier',
        short: 'Dépenses, prélèvements et revenus de chaque jour.',
        description:
          'Un code couleur par type d’opération, le détail d’un jour en un geste, les échéances des 30 prochains jours, et en tête du mois le total dépensé, prélevé et programmé.',
        problem: 'Difficile d’anticiper sans vue d’ensemble.',
        benefit: 'Tu vois venir les grosses échéances.',
      },
      {
        id: 'charges-fixes',
        icon: 'repeat',
        title: 'Charges fixes',
        short: 'Loyer, abonnements, assurances : déduits le jour venu.',
        description:
          'Chaque charge a son montant, sa catégorie, sa fréquence (hebdomadaire, mensuelle, trimestrielle ou annuelle) et sa date. FINITO la met de côté avant ta paie, puis la déduit quand elle tombe.',
        problem: 'Les prélèvements oubliés font les mauvaises surprises de fin de mois.',
        benefit: 'Ton budget du jour tient déjà compte de tout ce qui va partir.',
        visual: <ChargesCard />,
      },
      {
        id: 'revenus',
        icon: 'gift',
        title: 'Revenus',
        short: 'Une paie qui bouge ? Choisis sa vraie date.',
        description:
          'Ton salaire est ajouté automatiquement le jour venu. Si ta paie ne tombe pas toujours le même jour, choisis sa date mois par mois : la période de ton budget suit. Un remboursement ou une vente s’ajoutent comme revenus ponctuels.',
        problem: 'Les budgets calés sur le 1er du mois ne collent pas à la vraie date de paie.',
        benefit: 'Ton argent est réparti exactement jusqu’au jour où il arrive.',
        visual: <IncomesCard />,
      },
      {
        id: 'historique',
        icon: 'search',
        title: 'Historique',
        short: 'Retrouve n’importe quelle opération.',
        description: 'Toutes tes opérations jour par jour, avec une recherche par nom ou catégorie et des filtres.',
        problem: 'On ne sait plus où est passé l’argent.',
        benefit: 'Tu comprends tes habitudes et tu corriges ce qui doit l’être.',
        visual: <HistoryCard />,
      },
      {
        id: 'profils',
        icon: 'users',
        title: 'Jusqu’à 3 profils',
        short: 'Perso, couple, pro : chacun son budget.',
        description:
          'Chaque profil a son solde, ses dépenses, ses charges, ses revenus et son historique. Tu passes de l’un à l’autre en touchant la puce de profil.',
        problem: 'Mélanger plusieurs budgets fausse tous les chiffres.',
        benefit: 'Chaque budget reste juste.',
        visual: <ProfilesCard />,
      },
      {
        id: 'banque',
        icon: 'bank',
        title: 'Connexion bancaire',
        short: 'Facultative : ton solde mis à jour tout seul.',
        badge: soon ? 'Bientôt' : undefined,
        description:
          'Avec Powens, établissement de paiement agréé, FINITO récupère le solde de tes comptes et tes opérations, sans doublon avec ce que tu as noté à la main.',
        problem: 'Tout saisir à la main demande de la rigueur.',
        benefit: 'Ton budget reste à jour sans effort.',
        details: ['Identifiants bancaires saisis chez Powens, jamais dans FINITO', '« Déconnecter ma banque » coupe l’accès à tout moment'],
        visual: <BankCard soon={soon} />,
      },
    ],
  },
  {
    id: 'simuler',
    number: 3,
    tab: 'Simuler',
    title: 'Teste un achat avant de le faire.',
    lead: 'Jusqu’à 5 achats, comparés à ce qu’il te reste jusqu’à la paie. Rien n’est enregistré.',
    screen: <SimulateScreen />,
    screenLabel: 'Écran Simuler : 121,00 € d’achats, il reste 52 % du budget, ça passe.',
    features: [],
    extra: <SimulatorDemo />,
  },
];

export function Features() {
  return (
    <>
      <PageHero
        eyebrow="Fonctionnalités"
        title="Tout FINITO, en 3 onglets."
        lead="Comme dans l’app. Ouvre une fonctionnalité pour voir le détail."
      />

      <nav className="chapter-bar" aria-label="Chapitres" data-chapter-bar>
        <div className="container">
          <ol>
            {CHAPTERS.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`} data-chapter-link={c.id}>
                  <span className="chapter-bar__num num">{c.number}</span>
                  {c.tab}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      {CHAPTERS.map((c) => (
        <section key={c.id} id={c.id} className="chapter" aria-labelledby={`${c.id}-title`} data-chapter>
          <div className="container chapter__inner">
            <div className="chapter__visual">
              <div className="chapter__sticky reveal reveal--rise">
                <figure className="phone" role="img" aria-label={c.screenLabel}>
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
                    {c.screen}
                  </div>
                </figure>
              </div>
            </div>
            <div className="chapter__content">
              <p className="eyebrow reveal">
                Chapitre {c.number} · onglet {c.tab}
              </p>
              <h2 id={`${c.id}-title`} className="chapter__title reveal" style={{ ['--d' as string]: '60ms' }}>
                {c.title}
              </h2>
              <p className="lead reveal" style={{ ['--d' as string]: '120ms' }}>
                {c.lead}
              </p>
              {c.features.length > 0 ? (
                <div className="feature-list">
                  {c.features.map((f, i) => (
                    <FeatureItem key={f.id} feature={f} delay={i * 50} />
                  ))}
                </div>
              ) : null}
              {c.extra}
            </div>
          </div>
        </section>
      ))}

      <NotYet />

      <section className="cta cta--compact" aria-labelledby="feat-cta">
        <div className="container cta__inner">
          <h2 id="feat-cta" className="cta__title reveal">
            Prêt à voir ton budget du jour ?
          </h2>
          <div className="cta__actions reveal" style={{ ['--d' as string]: '100ms' }}>
            <StoreButtons />
          </div>
          <MoreLink to="/faq/">Une question ? Consulte la FAQ</MoreLink>
        </div>
      </section>
    </>
  );
}

function FeatureItem({ feature: f, delay }: { feature: Feature; delay: number }) {
  return (
    <details id={f.id} className="feature-item reveal" style={{ ['--d' as string]: `${delay}ms` }}>
      <summary>
        <span className="feature-item__icon">
          <Icon name={f.icon} size={20} />
        </span>
        <span className="feature-item__head">
          <strong>
            {f.title} {f.badge ? <span className="badge">{f.badge}</span> : null}
          </strong>
          <small>{f.short}</small>
        </span>
        <span className="feature-item__toggle" aria-hidden="true">
          <Icon name="chevronDown" size={20} />
        </span>
      </summary>
      <div className="feature-item__body">
        <p>{f.description}</p>
        <dl className="feature__pb">
          <div>
            <dt>
              <Icon name="alert" size={16} /> Le problème
            </dt>
            <dd>{f.problem}</dd>
          </div>
          <div>
            <dt>
              <Icon name="check" size={16} /> Ce que tu y gagnes
            </dt>
            <dd>{f.benefit}</dd>
          </div>
        </dl>
        {f.details ? (
          <ul className="ticks">
            {f.details.map((d) => (
              <li key={d}>
                <Icon name="check" size={16} />
                {d}
              </li>
            ))}
          </ul>
        ) : null}
        {f.visual ? <div className="feature-item__visual">{f.visual}</div> : null}
      </div>
    </details>
  );
}

/** Simulateur interactif : mêmes seuils que l'onglet Simuler de l'app. */
function SimulatorDemo() {
  return (
    <div id="simulation" className="simulation-demo">
      <form className="simulator app-card reveal" data-simulator data-available={sample.availableUntilPayCents} noValidate>
        <p className="simulator__intro">
          Essaie avec le budget d’exemple de l’app : <b className="num">{formatEUR(sample.availableUntilPayCents)}</b> jusqu’à la
          paie.
        </p>
        <div className="simulator__inputs">
          {[1, 2].map((n) => (
            <div key={n} className="field field--inline">
              <label htmlFor={`sim-${n}`}>Achat {n}</label>
              <span className="field__money">
                <input id={`sim-${n}`} name={`sim-${n}`} inputMode="decimal" autoComplete="off" placeholder="0,00" data-sim-input />
                <span aria-hidden="true">€</span>
              </span>
            </div>
          ))}
        </div>
        <div className="simulator__out">
          <div className="app-result">
            <span className="hud">Reste après achat</span>
            <b className="num" data-sim-after>
              {formatEUR(sample.availableUntilPayCents)}
            </b>
          </div>
          <div data-sim-gauge>
            <Segments ratio={1} color={levelColor.good} />
          </div>
          <p className="simulator__verdict" data-sim-verdict aria-live="polite">
            Ajoute un montant pour voir le verdict.
          </p>
        </div>
      </form>
      <p className="simulator__legend">
        « Ça passe » s’il te reste au moins 50 %, « serré » entre 25 et 50 %, « très juste » en dessous, « ça ne passe pas » si
        le total dépasse ton budget.
      </p>
    </div>
  );
}

function NotYet() {
  const items = [
    'Pas de synchronisation entre plusieurs appareils.',
    'Pas de version tablette ni web.',
    'Pas d’export des données pour le moment.',
    'Pas de conseils financiers : FINITO calcule, il ne recommande pas.',
  ];
  return (
    <section className="section section--tight" aria-labelledby="notyet-title">
      <div className="container container--narrow">
        <h2 id="notyet-title" className="faq-group-title reveal">
          Ce que FINITO ne fait pas (encore)
        </h2>
        <ul className="ticks ticks--muted ticks--grid">
          {items.map((t, i) => (
            <li key={t} className="reveal" style={{ ['--d' as string]: `${i * 60}ms` }}>
              <Icon name="info" size={16} />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
