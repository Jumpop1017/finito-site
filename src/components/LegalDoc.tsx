import type { ReactNode } from 'react';

import { config } from '../config';

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

/** Document légal : titre, date de mise à jour, sommaire, sections numérotées. */
export function LegalDoc({ title, intro, sections }: { title: string; intro?: ReactNode; sections: LegalSection[] }) {
  return (
    <article className="legal">
      <header className="page-hero page-hero--legal">
        <div className="container">
          <p className="eyebrow reveal">Document légal</p>
          <h1 className="page-hero__title reveal" style={{ ['--d' as string]: '60ms' }}>
            {title}
          </h1>
          <p className="legal__date reveal" style={{ ['--d' as string]: '120ms' }}>
            Dernière mise à jour : <time>{config.legalUpdatedAt}</time>
          </p>
        </div>
      </header>
      <div className="container container--narrow legal__layout">
        <nav className="legal__toc" aria-label="Sommaire">
          <p className="hud">Sommaire</p>
          <ol>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="prose legal__body">
          {intro ? <div className="legal__intro">{intro}</div> : null}
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`}>
                <span className="legal__num num">{i + 1}.</span> {s.title}
              </h2>
              {s.body}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
