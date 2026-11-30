import { LiquidRing, MonthScreen, PixelFace, SimulateScreen, TodayScreen, type Level } from '../components/AppUI';
import { Icon, type IconName } from '../components/Icon';
import { MoreLink, SectionHead } from '../components/Layout';
import { StoreButtons } from '../components/StoreButtons';
import { config, href } from '../config';
import { formatEUR, sample } from '../lib/format';

/**
 * Accueil en 5 blocs, une idée par bloc :
 * 1. Héros · 2. Le budget du jour · 3. L'app en 3 onglets · 4. Le visage (+ confidentialité en une ligne) · 5. Appel final.
 * Le détail vit sur les pages Fonctionnalités, Confidentialité et FAQ.
 */
export function Home() {
  return (
    <>
      <Hero />
      <DailyBudget />
      <AppTabs />
      <Playful />
      <FinalCta />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Héros                                                            */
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
          <p className="eyebrow reveal">Application de budget · iPhone et Android</p>
          <h1 id="hero-title" className="hero__title reveal" style={{ ['--d' as string]: '80ms' }}>
            Sache combien tu peux dépenser <em>aujourd’hui</em>.
          </h1>
          <p className="lead reveal" style={{ ['--d' as string]: '160ms' }}>
            Un seul chiffre à regarder, et ta fin de mois reste sous contrôle.
          </p>
          <div className="hero__actions reveal" id="telecharger" style={{ ['--d' as string]: '240ms' }}>
            <StoreButtons />
          </div>
          <ul className="hero__proof reveal" style={{ ['--d' as string]: '320ms' }}>
            <li>
              <Icon name="check" size={16} /> Sans compte
            </li>
            <li>
              <Icon name="check" size={16} /> Sans publicité
            </li>
            <li>
              <Icon name="check" size={16} /> Données sur ton téléphone
            </li>
          </ul>
        </div>

        <div className="hero__visual" data-tilt>
          <div className="hero__phone reveal reveal--rise" style={{ ['--d' as string]: '120ms' }} data-parallax="-0.06">
            <figure className="phone" role="img" aria-label="L’écran Aujourd’hui de FINITO : il te reste 24,50 € sur un budget du jour de 38,00 €.">
              <div className="phone__screen" aria-hidden="true">
                <PhoneChrome />
                <TodayScreen id="hero" />
              </div>
            </figure>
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
        </div>
      </div>
      <a className="hero__scroll" href="#budget" aria-label="Découvrir le budget du jour">
        <Icon name="arrowDown" size={18} />
      </a>
    </section>
  );
}

function PhoneChrome() {
  return (
    <>
      <div className="phone__island" />
      <div className="phone__status">
        <span className="num">9:41</span>
        <span className="phone__status-icons">
          <i />
          <i />
          <i />
        </span>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Le budget du jour                                                */
/* ------------------------------------------------------------------ */

function DailyBudget() {
  const lines = [
    { sign: '', label: 'Ton argent aujourd’hui', value: formatEUR(32000), count: 32000, tone: '' },
    { sign: '−', label: 'Prélèvements avant la paie', value: formatEUR(-5400), count: -5400, tone: 'neg' },
    { sign: '÷', label: 'Jours jusqu’à la paie', value: '7 jours', count: undefined, tone: '' },
  ];
  return (
    <section className="section section--band" id="budget" aria-labelledby="budget-title">
      <div className="container split">
        <div>
          <SectionHead
            id="budget-title"
            eyebrow="Le cœur de FINITO"
            title="Le budget du jour."
            lead="Dépense moins aujourd’hui, il augmente demain. Dépense plus, il baisse. Ta fin de mois est toujours protégée."
          />
          <ol className="calc-steps">
            {lines.map((l, i) => (
              <li key={l.label} className="calc-step reveal" style={{ ['--d' as string]: `${i * 110}ms` }}>
                <span className="calc-step__sign" aria-hidden="true">
                  {l.sign}
                </span>
                <span className="calc-step__label">{l.label}</span>
                <b className={['num', l.tone].filter(Boolean).join(' ')} data-count={l.count}>
                  {l.value}
                </b>
              </li>
            ))}
            <li className="calc-step calc-step--total reveal" style={{ ['--d' as string]: '330ms' }}>
              <span className="calc-step__sign" aria-hidden="true">
                =
              </span>
              <span className="calc-step__label">Ton budget du jour</span>
              <b className="num pos" data-count={sample.dailyBudgetCents}>
                {formatEUR(sample.dailyBudgetCents)}
              </b>
            </li>
          </ol>
          <MoreLink to="/fonctionnalites/#budget-du-jour">Comment c’est calculé</MoreLink>
        </div>
        <div className="split__visual">
          <div className="budget-ring reveal reveal--rise" data-parallax="-0.05">
            <LiquidRing id="budget" size={280} stroke={14} ratio={0.9}>
              <small>Aujourd’hui</small>
              <strong className="num">{formatEUR(sample.dailyBudgetCents)}</strong>
              <small>à dépenser</small>
            </LiquidRing>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. L'app en 3 onglets                                               */
/* ------------------------------------------------------------------ */

const TABS: { id: string; title: string; text: string; icon: IconName; label: string; link: string }[] = [
  {
    id: 'today',
    title: 'Aujourd’hui',
    text: 'Ton budget du jour et la santé de ton budget, d’un coup d’œil.',
    icon: 'home',
    label: 'Écran Aujourd’hui : il te reste 24,50 € sur 38,00 €, santé du budget en forme.',
    link: '/fonctionnalites/#aujourdhui',
  },
  {
    id: 'month',
    title: 'Mois',
    text: 'Ton mois jour par jour : dépenses, charges fixes et revenus.',
    icon: 'calendar',
    label: 'Écran Mois : calendrier de novembre et échéances à venir.',
    link: '/fonctionnalites/#mois',
  },
  {
    id: 'simulate',
    title: 'Simuler',
    text: 'Teste un achat avant de le faire. Verdict immédiat.',
    icon: 'scale',
    label: 'Écran Simuler : 121,00 € d’achats, il reste 52 % du budget, ça passe.',
    link: '/fonctionnalites/#simuler',
  },
];

function AppTabs() {
  return (
    <section className="section" aria-labelledby="tabs-title">
      <div className="container">
        <SectionHead id="tabs-title" eyebrow="L’application" title="Tout tient en 3 onglets." center />
        <div className="apptabs" data-apptabs>
          <div className="apptabs__list reveal" role="tablist" aria-label="Onglets de l’application">
            {TABS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`apptab-${t.id}`}
                className="apptabs__tab"
                aria-selected={i === 0}
                aria-controls="apptabs-panel"
                tabIndex={i === 0 ? 0 : -1}
                data-tab={i}
                data-label={t.label}
                data-link={href(t.link)}
              >
                <span className="apptabs__icon">
                  <Icon name={t.icon} size={20} />
                </span>
                <span className="apptabs__text">
                  <strong>{t.title}</strong>
                  <small>{t.text}</small>
                </span>
              </button>
            ))}
          </div>
          <div className="apptabs__panel reveal reveal--rise" id="apptabs-panel" role="tabpanel" aria-labelledby="apptab-today">
            <figure className="phone" role="img" aria-label={TABS[0].label} data-apptabs-phone>
              <div className="phone__screen" aria-hidden="true">
                <PhoneChrome />
                <div className="apptabs__screen is-active" data-screen="0">
                  <TodayScreen id="tabs" />
                </div>
                <div className="apptabs__screen" data-screen="1">
                  <MonthScreen />
                </div>
                <div className="apptabs__screen" data-screen="2">
                  <SimulateScreen />
                </div>
              </div>
            </figure>
            <p className="apptabs__caption" data-apptabs-caption>
              {TABS[0].text}
            </p>
            <a className="more-link apptabs__more" href={href(TABS[0].link)} data-apptabs-link>
              Voir le détail
              <Icon name="arrowRight" size={18} />
            </a>
          </div>
        </div>
        <p className="apptabs__also reveal">
          Et aussi : charges fixes, revenus, jusqu’à 3 profils
          {config.bankSync === 'soon' ? ', connexion bancaire (bientôt)' : ', connexion bancaire'}.{' '}
          <a href={href('/fonctionnalites/')}>Toutes les fonctionnalités</a>
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Le visage                                                        */
/* ------------------------------------------------------------------ */

const STATES: { level: Level; label: string; finito?: boolean }[] = [
  { level: 'good', label: 'En forme' },
  { level: 'good', label: 'Dans le bon' },
  { level: 'warning', label: 'Moli anlè sa…' },
  { level: 'danger', label: 'Critique' },
  { level: 'danger', label: 'Finito', finito: true },
];

function Playful() {
  return (
    <>
      <section className="section section--band" aria-labelledby="fun-title">
        <div className="container split split--reverse">
          <div>
            <SectionHead
              id="fun-title"
              eyebrow="Santé du budget"
              title="Ton budget a une tête."
              lead="Il sourit quand tout va bien, fait la moue quand ça se tend, et finit les yeux en croix quand il n’y a plus rien."
            />
            <ul className="faces reveal" aria-label="Les 5 humeurs de la santé du budget">
              {STATES.map((s) => (
                <li key={s.label}>
                  <PixelFace level={s.level} size={48} finito={s.finito} />
                  <small>{s.label}</small>
                </li>
              ))}
            </ul>
          </div>
          <div className="split__visual">
            <Playground />
          </div>
        </div>
      </section>
      <section className="privacy-strip" aria-label="Confidentialité">
        <div className="container privacy-strip__inner reveal">
          <span className="privacy-strip__icon">
            <Icon name="lock" size={20} />
          </span>
          <p>
            <strong>Tes données restent sur ton téléphone.</strong> Sans compte, sans publicité, sans pistage.
          </p>
          <MoreLink to="/securite/">En savoir plus</MoreLink>
        </div>
      </section>
    </>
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
        Dépensé aujourd’hui sur un budget de {formatEUR(sample.dailyBudgetCents)}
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
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Appel final                                                      */
/* ------------------------------------------------------------------ */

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
            : 'FINITO arrive bientôt sur iPhone et Android.'}
        </p>
        <div className="cta__actions reveal" style={{ ['--d' as string]: '160ms' }}>
          <StoreButtons />
        </div>
        <MoreLink to="/faq/">Une question ? Consulte la FAQ</MoreLink>
      </div>
    </section>
  );
}
