import { FaqList } from '../components/Faq';
import { MoreLink, PageHero } from '../components/Layout';
import { FAQ } from '../content/faq';

export function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Questions fréquentes"
        title="Tout ce que tu veux savoir sur FINITO."
        lead="Fonctionnement, budget du jour, données personnelles : les réponses décrivent l’application telle qu’elle est aujourd’hui."
      >
        <nav className="feature-nav reveal" aria-label="Thèmes de la FAQ" style={{ ['--d' as string]: '180ms' }}>
          <ul>
            {FAQ.map((g, i) => (
              <li key={g.title}>
                <a href={`#theme-${i + 1}`}>{g.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>
      {FAQ.map((group, i) => (
        <section key={group.title} className="section section--tight" aria-labelledby={`theme-${i + 1}`}>
          <div className="container container--narrow">
            <h2 id={`theme-${i + 1}`} className="faq-group-title reveal">
              {group.title}
            </h2>
            <FaqList items={group.items} />
          </div>
        </section>
      ))}
      <section className="section section--tight">
        <div className="container container--narrow center-row">
          <MoreLink to="/contact/">Tu ne trouves pas ta réponse ? Écris-nous</MoreLink>
        </div>
      </section>
    </>
  );
}
