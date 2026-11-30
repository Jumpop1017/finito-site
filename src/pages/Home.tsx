import { BankCard, HealthCard, PhoneFrame, PixelFace, TodayScreen, type Level } from '../components/AppUI';
import { FaqList } from '../components/Faq';
import { Icon, type IconName } from '../components/Icon';
import { MoreLink, SectionHead } from '../components/Layout';
import { StoreButtons } from '../components/StoreButtons';
import { config, href } from '../config';
import { ALL_FAQ } from '../content/faq';
import { formatEUR, sample } from '../lib/format';

const soon = config.bankSync === 'soon';

export function Home() {
  return (
    <>
      <Hero />
      <Problems />
      <DailyBudget />
      <Features />
      <HowItWorks />
      <Playful />
      <Privacy />
      <HomeFaq />
      <FinalCta />
    </>
  );
}

/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <div className="orb orb--green" data-parallax="0.18" />
        <div className="orb orb--sand" data-parallax="-0.1" />
        <div className="grid-lines" data-parallax="0.05" />
      </div>
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow reveal">Application de budget personnel · iPhone et Android</p>
          <h1 id="hero-title" className="hero__title reveal" style={{ ['--d' as string]: '80ms' }}>
            Sache combien tu peux dépenser <em>aujourd’hui</em>.
          </h1>
          <p className="lead reveal" style={{ ['--d' as string]: '160ms' }}>
            FINITO met de côté tes prélèvements jusqu’à la paie et partage le reste en un budget du jour. Un seul chiffre à
            regarder, et ta fin de mois reste sous contrôle.
          </p>
          <div className="hero__actions reveal" id="telecharger" style={{ ['--d' as string]: '240ms' }}>
            <StoreButtons />
            <a className="btn btn--ghost" href={href('/fonctionnalites/')}>
              Voir les fonctionnalités
              <Icon name="arrowRight" size={18} />
            </a>
          </div>
          <ul className="hero__proof reveal" style={{ ['--d' as string]: '320ms' }}>
            <li>
              <Icon name="check" size={16} /> Sans compte à créer
            </li>
            <li>
              <Icon name="check" size={16} /> Sans publicité
            </li>
            <li>
              <Icon name="check" size={16} /> Données gardées sur ton téléphone
            </li>
          </ul>
        </div>

        <div className="hero__visual" data-tilt>
          <div className="hero__phone reveal reveal--rise" style={{ ['--d' as string]: '120ms' }} data-parallax="-0.06">
            <PhoneFrame label="L’écran Aujourd’hui de FINITO : il te reste 24,50 € sur un budget du jour de 38,00 €.">
              <TodayScreen id="hero" />
            </PhoneFrame>
          </div>
          <div className="float float--a reveal" style={{ ['--d' as string]: '420ms' }} data-parallax="0.12" aria-hidden="true">
            <div className="float__card">
              <PixelFace level="good" size={38} />
              <span>
                <small>Santé du budget</small>
                <b className="pos">En forme · 86 %</b>
              </span>
            </div>
          </div>
          <div className="float float--b reveal" style={{ ['--d' as string]: '540ms' }} data-parallax="0.2" aria-hidden="true">
            <div className="float__card">
              <span className="float__icon float__icon--pos">
                <Icon name="trendingUp" size={18} />
              </span>
              <span>
                <small>Dès demain</small>
                <b className="num">{formatEUR(sample.tomorrowDailyCents)} / jour</b>
              </span>
            </div>
          </div>
          <div className="float float--c reveal" style={{ ['--d' as string]: '660ms' }} data-parallax="0.08" aria-hidden="true">
            <div className="float__card">
              <span className="float__icon">
                <Icon name="calendar" size={18} />
              </span>
              <span>
                <small>Prochain prélèvement</small>
                <b>Forfait mobile · 1 déc.</b>
              </span>
            </div>
          </div>
        </div>
      </div>
      <a className="hero__scroll" href="#pourquoi" aria-label="Découvrir pourquoi FINITO">
        <Icon name="arrowDown" size={18} />
      </a>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const PROBLEMS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'receipt', title: 'Les dépenses filent', text: 'Un café, un plein, une course en plus : sans suivi, on ne sait plus où on en est.' },
  { icon: 'eyeOff', title: 'Le solde ment un peu', text: 'Il ne dit pas ce qui va encore partir en prélèvements avant la paie.' },
  { icon: 'clock', title: 'La fin de mois surprend', text: 'Difficile d’anticiper un achat quand on ne voit pas les jours qui restent.' },
  { icon: 'scale', title: 'L’argent est mal réparti', text: 'Trop au début du mois, plus rien à la fin. Le classique.' },
  { icon: 'chart', title: 'Les applis compliquent', text: 'Tableaux, graphiques, catégories à remplir : on abandonne au bout d’une semaine.' },
];

function Problems() {
  return (
    <section className="section" id="pourquoi" aria-labelledby="pourquoi-title">
      <div className="container">
        <SectionHead
          id="pourquoi-title"
          eyebrow="Pourquoi FINITO ?"
          title={
            <>
              Ton solde ne te dit pas
              <br /> ce que tu peux dépenser.
            </>
          }
          lead="FINITO, si. Pas de tableaux à remplir ni de graphiques à décrypter : une réponse claire, chaque jour, à partir de ce que tu as vraiment."
        />
        <div className="problems">
          {PROBLEMS.map((p, i) => (
            <article key={p.title} className="problem reveal" style={{ ['--d' as string]: `${i * 70}ms` }}>
              <span className="problem__icon">
                <Icon name={p.icon} size={22} />
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
          <article className="problem problem--answer reveal" style={{ ['--d' as string]: '350ms' }}>
            <span className="problem__icon">
              <Icon name="sparkles" size={22} />
            </span>
            <h3>La réponse FINITO</h3>
            <p>Un budget du jour, recalculé à chaque dépense, qui protège ta fin de mois.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function DailyBudget() {
  const steps = [
    { label: 'Argent au début de la journée', value: 32000, sign: '' },
    { label: 'Prélèvements prévus avant la paie', value: -5400, sign: '−' },
    { label: 'Disponible jusqu’à la paie', value: 26600, sign: '=' },
  ];
  return (
    <section className="section section--band" aria-labelledby="budget-title">
      <div className="container split">
        <div>
          <SectionHead
            id="budget-title"
            eyebrow="Le cœur de FINITO"
            title="Le budget du jour."
            lead="Un montant indicatif qui te dit combien tu peux dépenser aujourd’hui. Il est calculé à partir de ton argent, de tes prélèvements et de la date de ta paie — rien d’autre à surveiller."
          />
          <ol className="calc-steps">
            {steps.map((s, i) => (
              <li key={s.label} className="calc-step reveal" style={{ ['--d' as string]: `${i * 110}ms` }}>
                <span className="calc-step__sign" aria-hidden="true">
                  {s.sign}
                </span>
                <span className="calc-step__label">{s.label}</span>
                <b className={['num', s.value < 0 ? 'neg' : ''].join(' ')} data-count={s.value}>
                  {formatEUR(s.value)}
                </b>
              </li>
            ))}
            <li className="calc-step reveal" style={{ ['--d' as string]: '330ms' }}>
              <span className="calc-step__sign" aria-hidden="true">
                ÷
              </span>
              <span className="calc-step__label">Jours jusqu’à la paie, jour de paie inclus</span>
              <b className="num">7 jours</b>
            </li>
            <li className="calc-step calc-step--total reveal" style={{ ['--d' as string]: '440ms' }}>
              <span className="calc-step__sign" aria-hidden="true">
                =
              </span>
              <span className="calc-step__label">Ton budget du jour</span>
              <b className="num pos" data-count={sample.dailyBudgetCents}>
                {formatEUR(sample.dailyBudgetCents)}
              </b>
            </li>
          </ol>
          <p className="note reveal">
            Exemple : 25,00 € dépensés sur un budget de 16,00 € ? Le dépassement est repris sur les jours suivants, et la ligne
            « Dès demain » te montre aussitôt ton nouveau budget par jour.
          </p>
          <MoreLink to="/fonctionnalites/#budget-du-jour">Tout savoir sur le budget du jour</MoreLink>
        </div>
        <div className="split__visual">
          <div className="reveal reveal--rise" data-parallax="-0.05">
            <PhoneFrame label="Exemple d’écran : après 13,50 € de dépenses, il reste 24,50 € pour la journée." className="phone--tilt-left">
              <TodayScreen id="budget" />
            </PhoneFrame>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Features() {
  return (
    <section className="section" aria-labelledby="features-title">
      <div className="container">
        <SectionHead
          id="features-title"
          eyebrow="Fonctionnalités"
          title="Tout ce qu’il faut. Rien de plus."
          lead="Trois onglets — Aujourd’hui, Mois et Simuler — et un bouton « + » pour noter une dépense en quelques secondes."
          center
        />
        <div className="bento">
          <article className="tile tile--wide reveal">
            <div className="tile__text">
              <span className="tile__icon">
                <Icon name="smile" />
              </span>
              <h3>Santé du budget</h3>
              <p>Une note de 0 à 100 % et un petit visage qui change d’humeur avec ton rythme de dépenses.</p>
            </div>
            <div className="tile__visual">
              <HealthCard percent={86} level="good" label="En forme" />
              <HealthCard percent={38} level="warning" label="Moli anlè sa…" />
            </div>
          </article>
          <article className="tile reveal" style={{ ['--d' as string]: '80ms' }}>
            <span className="tile__icon">
              <Icon name="scale" />
            </span>
            <h3>Simulation d’achat</h3>
            <p>Teste jusqu’à 5 achats avant de les faire. Verdict immédiat, sans toucher à ton vrai budget.</p>
            <a className="tile__link" href={href('/fonctionnalites/#simulation')}>
              Découvrir <Icon name="arrowRight" size={16} />
            </a>
          </article>
          <article className="tile reveal" style={{ ['--d' as string]: '160ms' }}>
            <span className="tile__icon">
              <Icon name="calendar" />
            </span>
            <h3>Calendrier du mois</h3>
            <p>Dépenses, prélèvements et revenus jour par jour, et les échéances des 30 prochains jours.</p>
            <a className="tile__link" href={href('/fonctionnalites/#calendrier')}>
              Découvrir <Icon name="arrowRight" size={16} />
            </a>
          </article>
          <article className="tile reveal" style={{ ['--d' as string]: '80ms' }}>
            <span className="tile__icon">
              <Icon name="repeat" />
            </span>
            <h3>Charges fixes</h3>
            <p>Loyer, abonnements, assurances, crédits, factures : déduits automatiquement le jour venu.</p>
            <a className="tile__link" href={href('/fonctionnalites/#charges-fixes')}>
              Découvrir <Icon name="arrowRight" size={16} />
            </a>
          </article>
          <article className="tile reveal" style={{ ['--d' as string]: '160ms' }}>
            <span className="tile__icon">
              <Icon name="wallet" />
            </span>
            <h3>Revenus et paie variable</h3>
            <p>Ta paie ne tombe pas toujours le même jour ? Choisis sa vraie date, mois par mois.</p>
            <a className="tile__link" href={href('/fonctionnalites/#revenus')}>
              Découvrir <Icon name="arrowRight" size={16} />
            </a>
          </article>
          <article className="tile tile--profiles reveal" style={{ ['--d' as string]: '240ms' }}>
            <span className="tile__icon">
              <Icon name="users" />
            </span>
            <h3>Jusqu’à 3 profils</h3>
            <p>Perso, couple, pro : chaque profil a son solde, ses dépenses et son historique.</p>
            <a className="tile__link" href={href('/fonctionnalites/#profils')}>
              Découvrir <Icon name="arrowRight" size={16} />
            </a>
          </article>
          <article className="tile tile--wide reveal">
            <div className="tile__text">
              <span className="tile__icon">
                <Icon name="bank" />
              </span>
              <h3>
                Connexion bancaire facultative {soon ? <span className="badge">Bientôt</span> : null}
              </h3>
              <p>
                Ton solde et tes opérations mis à jour tout seuls, via Powens. Tu te connectes chez Powens : FINITO ne voit jamais
                tes identifiants bancaires.
              </p>
            </div>
            <div className="tile__visual tile__visual--bank">
              <BankCard soon={soon} />
            </div>
          </article>
        </div>
        <div className="center-row">
          <a className="btn btn--ghost" href={href('/fonctionnalites/')}>
            Voir toutes les fonctionnalités
            <Icon name="arrowRight" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function HowItWorks() {
  const steps = [
    {
      title: 'Indique ton solde',
      text: soon
        ? 'L’argent sur ton compte aujourd’hui. C’est tout ce qu’il faut pour commencer.'
        : 'L’argent sur ton compte aujourd’hui, ou connecte ta banque pour qu’il se mette à jour tout seul.',
    },
    { title: 'Indique ta paie', text: 'Le jour où elle tombe et, si tu veux, son montant habituel. FINITO répartit ton argent jusqu’à cette date.' },
    { title: 'Note tes dépenses', text: 'Un « + », un montant, une catégorie. Ton budget du jour et la santé de ton budget se recalculent aussitôt.' },
  ];
  return (
    <section className="section section--band" aria-labelledby="how-title">
      <div className="container">
        <SectionHead id="how-title" eyebrow="Comment ça marche ?" title="Prêt en moins d’une minute." center />
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title} className="step reveal" style={{ ['--d' as string]: `${i * 120}ms` }}>
              <span className="step__num num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="note note--center reveal">
          Envie de voir avant de commencer ? Au premier lancement, « Voir avec des données d’exemple » remplit l’app avec un exemple
          complet.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const STATES: { level: Level; label: string; range: string; finito?: boolean }[] = [
  { level: 'good', label: 'En forme', range: '80 % et plus' },
  { level: 'good', label: 'Dans le bon', range: '50 à 79 %' },
  { level: 'warning', label: 'Moli anlè sa…', range: '25 à 49 %' },
  { level: 'danger', label: 'Critique', range: '1 à 24 %' },
  { level: 'danger', label: 'Finito', range: '0 %', finito: true },
];

function Playful() {
  return (
    <section className="section" aria-labelledby="fun-title">
      <div className="container split split--reverse">
        <div>
          <SectionHead
            id="fun-title"
            eyebrow="Une gestion qui donne envie"
            title="Ton budget a une tête."
            lead="Un petit visage réagit à chacune de tes dépenses : il sourit quand tout va bien, fait la moue quand ça se tend, et finit les yeux en croix quand il n’y a plus rien. Simple, parlant, et franchement plus sympa qu’un tableau."
          />
          <ul className="states">
            {STATES.map((s, i) => (
              <li key={s.label} className="state reveal" style={{ ['--d' as string]: `${i * 70}ms` }}>
                <PixelFace level={s.level} size={44} finito={s.finito} />
                <span>
                  <b style={{ color: s.finito ? '#e58378' : undefined }}>{s.label}</b>
                  <small>{s.range}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="split__visual">
          <Playground />
        </div>
      </div>
    </section>
  );
}

/**
 * Démo interactive : la note « Aujourd'hui » de la santé du budget, avec la règle de l'app
 * (100 % tant que le budget du jour est respecté, −60 points par budget du jour dépassé).
 */
function Playground() {
  return (
    <div className="playground app-card reveal reveal--rise" data-playground data-budget={sample.dailyBudgetCents}>
      <p className="hud hud--accent">À toi de jouer</p>
      <div className="playground__face" aria-hidden="true">
        <PixelFace level="good" size={112} />
      </div>
      <p className="playground__state">
        <b data-pg-label className="pos">
          En forme
        </b>
        <span className="num" data-pg-pct>
          100 %
        </span>
      </p>
      <label className="playground__label" htmlFor="pg-range">
        Dépensé aujourd’hui sur un budget du jour de {formatEUR(sample.dailyBudgetCents)}
      </label>
      <input
        id="pg-range"
        className="range"
        type="range"
        min={0}
        max={12000}
        step={50}
        defaultValue={1350}
        aria-valuetext={formatEUR(1350)}
        data-pg-range
      />
      <p className="playground__amount">
        <b className="num" data-pg-amount aria-live="polite">
          {formatEUR(1350)}
        </b>
        <span data-pg-left>Il te reste {formatEUR(2450)}</span>
      </p>
      <p className="playground__hint">Démonstration basée sur la note « Aujourd’hui » de la santé du budget.</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Privacy() {
  const points: { icon: IconName; title: string; text: string }[] = [
    { icon: 'phone', title: 'Tes données restent sur ton téléphone', text: 'Solde, dépenses, charges, revenus : tout est enregistré dans l’app, sur ton appareil.' },
    { icon: 'user', title: 'Aucun compte à créer', text: 'Ni nom, ni e-mail, ni mot de passe. Tu ouvres l’app, tu commences.' },
    { icon: 'eyeOff', title: 'Ni publicité, ni pistage', text: 'Aucune régie, aucun outil de mesure d’audience. Aucune donnée vendue ou partagée.' },
    {
      icon: 'lock',
      title: 'Ta banque, seulement si tu veux',
      text: 'Connexion facultative via Powens, établissement de paiement agréé. Tes identifiants bancaires ne passent jamais par FINITO.',
    },
  ];
  return (
    <section className="section section--band" aria-labelledby="privacy-title">
      <div className="container">
        <SectionHead
          id="privacy-title"
          eyebrow="Confidentialité"
          title="Tes finances, c’est privé."
          lead="FINITO a été pensée pour en savoir le moins possible sur toi."
          center
        />
        <div className="privacy-grid">
          {points.map((p, i) => (
            <article key={p.title} className="privacy-point reveal" style={{ ['--d' as string]: `${i * 80}ms` }}>
              <span className="privacy-point__icon">
                <Icon name={p.icon} size={22} />
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
        <div className="center-row">
          <MoreLink to="/securite/">Ce que FINITO fait exactement de tes données</MoreLink>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function HomeFaq() {
  return (
    <section className="section" aria-labelledby="faq-title">
      <div className="container container--narrow">
        <SectionHead id="faq-title" eyebrow="FAQ" title="Questions fréquentes" center />
        <FaqList items={ALL_FAQ.filter((f) => f.home)} />
        <div className="center-row">
          <MoreLink to="/faq/">Toutes les questions</MoreLink>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="cta__glow" data-parallax="0.1" aria-hidden="true" />
      <div className="container cta__inner">
        <h2 id="cta-title" className="cta__title reveal">
          Garde la main sur ta fin de mois.
        </h2>
        <p className="lead reveal" style={{ ['--d' as string]: '80ms' }}>
          {config.appStoreUrl || config.playStoreUrl
            ? 'Télécharge FINITO et découvre ton budget du jour en moins d’une minute.'
            : 'FINITO arrive bientôt sur iPhone et Android. Une question d’ici là ? Écris-nous.'}
        </p>
        <div className="cta__actions reveal" style={{ ['--d' as string]: '160ms' }}>
          <StoreButtons />
          <a className="btn btn--ghost" href={href('/contact/')}>
            Nous contacter
          </a>
        </div>
      </div>
    </section>
  );
}
