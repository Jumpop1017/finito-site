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
  PhoneFrame,
  ProfilesCard,
  Segments,
  SimulateScreen,
  TodayScreen,
  TomorrowCard,
  levelColor,
} from '../components/AppUI';
import { Icon } from '../components/Icon';
import { MoreLink, PageHero, SectionHead } from '../components/Layout';
import { StoreButtons } from '../components/StoreButtons';
import { config } from '../config';
import { formatEUR, sample } from '../lib/format';

const soon = config.bankSync === 'soon';

interface Feature {
  id: string;
  nav: string;
  eyebrow: string;
  title: string;
  description: ReactNode;
  problem: string;
  benefit: string;
  details?: string[];
  badge?: string;
  visual: ReactNode;
}

const FEATURES: Feature[] = [
  {
    id: 'budget-du-jour',
    nav: 'Budget du jour',
    eyebrow: 'Écran Aujourd’hui',
    title: 'Le budget du jour, en un coup d’œil',
    description:
      'Le grand anneau de l’écran Aujourd’hui affiche ce qu’il te reste à dépenser dans la journée. Il se vide au fil de tes dépenses et passe au rouge si tu dépasses. Juste en dessous : prévu, dépensé, et ce que tu as économisé depuis ta dernière paie.',
    problem: 'Ton solde bancaire ne tient pas compte des prélèvements à venir ni du nombre de jours qui restent.',
    benefit: 'Tu sais immédiatement si tu peux te faire plaisir aujourd’hui, sans calcul de tête.',
    details: [
      'Budget fixe toute la journée, recalculé chaque matin',
      'Prélèvements prévus avant la paie mis de côté',
      'Revenus à venir comptés seulement une fois reçus, par prudence',
    ],
    visual: (
      <PhoneFrame label="Écran Aujourd’hui : il te reste 24,50 € sur 38,00 €, santé du budget en forme.">
        <TodayScreen id="feat-today" />
      </PhoneFrame>
    ),
  },
  {
    id: 'transparence',
    nav: 'Transparence',
    eyebrow: 'Comment c’est calculé ?',
    title: 'Un calcul que tu peux vérifier',
    description:
      'Un lien sous le budget du jour ouvre le détail du calcul avec tes vrais chiffres : argent au début de la journée, prélèvements mis de côté, jours jusqu’à la paie. Un manuel d’utilisation complet est aussi intégré à l’app.',
    problem: 'Les applis de budget donnent souvent des chiffres sans expliquer d’où ils viennent.',
    benefit: 'Tu comprends chaque euro de ton budget, et tu peux lui faire confiance.',
    visual: <CalcCard />,
  },
  {
    id: 'des-demain',
    nav: 'Dès demain',
    eyebrow: 'Rééquilibrage automatique',
    title: 'Un écart aujourd’hui, un budget ajusté demain',
    description:
      'Tu as dépensé plus que prévu ? La différence est répartie sur les jours suivants. Une petite journée ? Elle leur est redonnée. Après ta première dépense du jour, la ligne « Dès demain » affiche ton nouveau budget par jour.',
    problem: 'Un gros achat en début de mois peut ruiner les semaines suivantes sans qu’on s’en rende compte.',
    benefit: 'Tu vois tout de suite l’effet d’une dépense sur les jours qui viennent.',
    visual: <TomorrowCard />,
  },
  {
    id: 'sante',
    nav: 'Santé du budget',
    eyebrow: 'Indicateur de santé financière',
    title: 'La santé de ton budget, d’un regard',
    description:
      'Une note de 0 à 100 % et un petit visage résument ta situation. Elle tient compte de ton rythme de dépenses depuis la paie, de ce qu’il te reste par rapport à tes habitudes des 30 derniers jours, et de tes dépassements du jour. Vert à partir de 50 %, orange de 25 à 50 %, rouge en dessous.',
    problem: 'Un chiffre seul ne dit pas si la tendance est bonne ou mauvaise.',
    benefit: 'Tu repères un dérapage avant qu’il ne devienne un problème.',
    visual: (
      <div className="stack">
        <HealthCard percent={86} level="good" label="En forme" />
        <HealthCard percent={38} level="warning" label="Moli anlè sa…" />
        <HealthCard percent={12} level="danger" label="Critique" />
      </div>
    ),
  },
  {
    id: 'depenses',
    nav: 'Dépenses',
    eyebrow: 'Ajout rapide',
    title: 'Une dépense notée en trois gestes',
    description:
      'Le bouton « + » ouvre une feuille d’ajout : un montant, une catégorie (Courses, Transport, Loisirs, Santé, Shopping, Autres), et c’est enregistré. Avant de valider, FINITO te montre ce qu’il te restera aujourd’hui et ton budget dès demain. Une note et la date d’hier sont disponibles dans « Plus d’options ».',
    problem: 'Noter ses dépenses est fastidieux, alors on arrête.',
    benefit: 'Le suivi au quotidien devient un réflexe de quelques secondes.',
    details: [
      'Alerte anti-doublon quand une dépense ressemble à une charge fixe déjà comptée',
      'Toute opération peut être retirée : le budget se recalcule',
      'Ajout rapide d’un revenu ponctuel depuis le même bouton',
    ],
    visual: <ExpenseSheet />,
  },
  {
    id: 'charges-fixes',
    nav: 'Charges fixes',
    eyebrow: 'Dépenses récurrentes',
    title: 'Tes charges fixes, déduites le jour venu',
    description:
      'Loyer, abonnements, assurances, crédits, factures : chaque charge a son montant, sa catégorie, sa fréquence (hebdomadaire, mensuelle, trimestrielle ou annuelle) et sa date de prélèvement. FINITO la met de côté avant ta paie, puis la déduit automatiquement quand elle tombe.',
    problem: 'Les prélèvements oubliés font les mauvaises surprises de fin de mois.',
    benefit: 'Ton budget du jour tient déjà compte de tout ce qui va partir.',
    details: ['Total mensuel affiché, toutes fréquences ramenées au mois', 'Modifier une charge ne change que les prochains prélèvements'],
    visual: <ChargesCard />,
  },
  {
    id: 'revenus',
    nav: 'Revenus',
    eyebrow: 'Revenus réguliers et ponctuels',
    title: 'Une paie qui bouge ? Pas de problème',
    description:
      'Ton salaire et tes autres revenus réguliers sont ajoutés automatiquement le jour venu, une seule fois par mois. Si ta paie ne tombe pas toujours le même jour, choisis sa vraie date mois par mois : la période de ton budget suit. Un remboursement, une vente ou un cadeau s’ajoutent comme revenus ponctuels.',
    problem: 'Les budgets calés sur le 1er du mois ne collent pas à la vraie date de paie.',
    benefit: 'Ton argent est réparti exactement jusqu’au jour où il arrive.',
    details: ['Montant reçu corrigeable : le solde suit la différence', 'Aucun doublon, même si tu changes la date d’un versement'],
    visual: <IncomesCard />,
  },
  {
    id: 'calendrier',
    nav: 'Calendrier',
    eyebrow: 'Onglet Mois',
    title: 'Ton mois, jour par jour',
    description:
      'Le calendrier affiche tes dépenses, prélèvements et revenus avec un code couleur. Touche un jour pour voir son détail. En dessous, les échéances des 30 prochains jours, et en tête du mois le total dépensé, prélevé et programmé.',
    problem: 'Difficile d’anticiper ce qui arrive sans vue d’ensemble.',
    benefit: 'Tu vois venir les grosses échéances et tu t’organises.',
    visual: (
      <PhoneFrame label="Onglet Mois : calendrier de novembre avec les dépenses, prélèvements et revenus de chaque jour.">
        <MonthScreen />
      </PhoneFrame>
    ),
  },
  {
    id: 'historique',
    nav: 'Historique',
    eyebrow: 'Catégorisation et recherche',
    title: 'Retrouve n’importe quelle opération',
    description:
      'L’historique regroupe toutes tes opérations par jour, avec le total de chaque journée. Une recherche par nom ou par catégorie et des filtres (dépenses, prélèvements, revenus) te mènent droit à ce que tu cherches.',
    problem: 'On ne sait plus où est passé l’argent.',
    benefit: 'Tu comprends tes habitudes et tu corriges ce qui doit l’être.',
    visual: <HistoryCard />,
  },
  {
    id: 'simulation',
    nav: 'Simulation',
    eyebrow: 'Onglet Simuler',
    title: 'Teste un achat avant de le faire',
    description:
      'Entre jusqu’à 5 achats : FINITO compare leur total à l’argent dont tu disposes jusqu’à la paie et te répond tout de suite. « Ça passe » s’il te reste au moins la moitié, « serré » entre 25 et 50 %, « très juste » en dessous, ou « ça ne passe pas ».',
    problem: 'On découvre trop tard qu’un achat déséquilibre la fin du mois.',
    benefit: 'Tu décides en connaissance de cause. Rien n’est enregistré dans ton vrai budget.',
    visual: (
      <PhoneFrame label="Écran Simuler : 121,00 € d’achats, il reste 52 % du budget, ça passe.">
        <SimulateScreen />
      </PhoneFrame>
    ),
  },
  {
    id: 'profils',
    nav: 'Profils',
    eyebrow: 'Plusieurs budgets',
    title: 'Jusqu’à 3 profils séparés',
    description:
      'Un budget perso, un budget de couple, un budget pro : chaque profil a son propre solde, ses dépenses, ses charges, ses revenus, ses réglages et son historique. Quand tu reviens sur un profil, ses prélèvements et revenus manqués sont rattrapés.',
    problem: 'Mélanger plusieurs budgets dans une même appli fausse tous les chiffres.',
    benefit: 'Chaque budget reste juste, et tu passes de l’un à l’autre en un geste.',
    visual: <ProfilesCard />,
  },
  {
    id: 'banque',
    nav: 'Banque',
    eyebrow: 'Facultatif',
    badge: soon ? 'Bientôt' : undefined,
    title: 'Connexion bancaire, si tu le souhaites',
    description:
      'Avec Powens, établissement de paiement agréé, FINITO peut récupérer le solde de tes comptes et tes opérations. Le solde utilisé tient compte des paiements par carte pas encore débités. Une dépense notée à la main compte tout de suite, puis elle est remplacée par la ligne de ta banque, sans doublon.',
    problem: 'Tout saisir à la main demande de la rigueur.',
    benefit: 'Ton budget reste à jour sans effort, et tu gardes la main sur les comptes pris en compte.',
    details: [
      'Identifiants bancaires saisis chez Powens, jamais dans FINITO',
      'Comptes courants et cartes pris en compte par défaut, pas les livrets',
      '« Déconnecter ma banque » coupe l’accès ; ton historique reste',
    ],
    visual: <BankCard soon={soon} />,
  },
];

export function Features() {
  return (
    <>
      <PageHero
        eyebrow="Fonctionnalités"
        title={
          <>
            Tout pour tenir ton budget,
            <br /> rien pour te compliquer la vie.
          </>
        }
        lead="Voici, une par une, les fonctionnalités de FINITO — telles qu’elles existent dans l’application."
      >
        <nav className="feature-nav reveal" aria-label="Fonctionnalités" style={{ ['--d' as string]: '180ms' }}>
          <ul>
            {FEATURES.map((f) => (
              <li key={f.id}>
                <a href={`#${f.id}`}>{f.nav}</a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div className="features">
        {FEATURES.map((f, i) => (
          <section key={f.id} id={f.id} className={['feature', i % 2 ? 'feature--reverse' : ''].join(' ')} aria-labelledby={`${f.id}-title`}>
            <div className="container feature__inner">
              <div className="feature__text">
                <p className="eyebrow reveal">
                  {f.eyebrow} {f.badge ? <span className="badge">{f.badge}</span> : null}
                </p>
                <h2 id={`${f.id}-title`} className="feature__title reveal" style={{ ['--d' as string]: '60ms' }}>
                  {f.title}
                </h2>
                <p className="feature__desc reveal" style={{ ['--d' as string]: '120ms' }}>
                  {f.description}
                </p>
                <dl className="feature__pb reveal" style={{ ['--d' as string]: '180ms' }}>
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
                  <ul className="ticks reveal" style={{ ['--d' as string]: '240ms' }}>
                    {f.details.map((d) => (
                      <li key={d}>
                        <Icon name="check" size={16} />
                        {d}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <div className="feature__visual reveal reveal--rise" data-parallax={i % 2 ? '-0.04' : '0.04'}>
                {f.visual}
              </div>
            </div>
          </section>
        ))}
      </div>

      <SimulatorDemo />
      <NotYet />

      <section className="cta cta--compact" aria-labelledby="feat-cta">
        <div className="container cta__inner">
          <h2 id="feat-cta" className="cta__title reveal">
            Prêt à voir ton budget du jour ?
          </h2>
          <div className="cta__actions reveal" style={{ ['--d' as string]: '100ms' }}>
            <StoreButtons />
          </div>
          <MoreLink to="/faq/">Encore une question ? Consulte la FAQ</MoreLink>
        </div>
      </section>
    </>
  );
}

/** Simulateur interactif : mêmes seuils que l'onglet Simuler de l'app. */
function SimulatorDemo() {
  return (
    <section className="section section--band" aria-labelledby="demo-title">
      <div className="container container--narrow">
        <SectionHead
          id="demo-title"
          eyebrow="Essaie maintenant"
          title="La simulation, en vrai."
          lead={`Avec le budget d’exemple de l’app : ${formatEUR(sample.availableUntilPayCents)} jusqu’à la paie. Entre un ou deux achats pour voir le verdict.`}
          center
        />
        <form className="simulator app-card reveal" data-simulator data-available={sample.availableUntilPayCents} noValidate>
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
              Ajoute un montant pour voir l’effet sur ton budget.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

function NotYet() {
  const items = [
    'Pas de synchronisation entre plusieurs appareils : tes données restent sur ton téléphone.',
    'Pas de version pour tablette ni de version web.',
    'Pas d’export de tes données depuis l’app pour le moment.',
    'Pas de conseils financiers ou en investissement : FINITO calcule, il ne recommande pas.',
  ];
  return (
    <section className="section" aria-labelledby="notyet-title">
      <div className="container container--narrow">
        <SectionHead
          id="notyet-title"
          eyebrow="En toute transparence"
          title="Ce que FINITO ne fait pas (encore)."
          lead="Mieux vaut le savoir avant de commencer."
        />
        <ul className="ticks ticks--muted">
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
