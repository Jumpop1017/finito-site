import type { ReactNode } from 'react';

import { absoluteUrl, config, href } from '../config';
import { assets } from '../lib/assets';
import { Icon } from './Icon';
import { StoreButtons } from './StoreButtons';

export interface PageMeta {
  /** Chemin de la page, avec barre finale : `/`, `/faq/`… */
  path: string;
  title: string;
  description: string;
  /** Fil d'Ariane (données structurées) : libellé court de la page. */
  crumb?: string;
  jsonLd?: object[];
  noindex?: boolean;
}

export const NAV = [
  { path: '/fonctionnalites/', label: 'Fonctionnalités' },
  { path: '/securite/', label: 'Confidentialité' },
  { path: '/faq/', label: 'FAQ' },
  { path: '/contact/', label: 'Contact' },
] as const;

/** Thème appliqué avant le premier affichage : évite tout flash et active les animations seulement si JS est là. */
const BOOT = `document.documentElement.classList.add('js');`;

export function Document({ meta, children }: { meta: PageMeta; children: ReactNode }) {
  const canonical = absoluteUrl(meta.path);
  const ogImage = absoluteUrl('/images/og-finito.png');
  const fullTitle = meta.path === '/' ? meta.title : `${meta.title} · FINITO`;
  const breadcrumb =
    meta.path !== '/' && meta.crumb
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Accueil', item: absoluteUrl('/') },
            { '@type': 'ListItem', position: 2, name: meta.crumb, item: canonical },
          ],
        }
      : null;
  const structured = [...(meta.jsonLd ?? []), ...(breadcrumb ? [breadcrumb] : [])];

  return (
    <html lang="fr">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <title>{fullTitle}</title>
        <meta name="description" content={meta.description} />
        {meta.noindex ? <meta name="robots" content="noindex" /> : null}
        <link rel="canonical" href={canonical} />
        <meta name="theme-color" content="#182B24" />
        <meta name="color-scheme" content="dark" />
        <meta name="format-detection" content="telephone=no" />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="FINITO" />
        <meta property="og:locale" content={config.locale} />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="FINITO — sache combien tu peux dépenser aujourd’hui." />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={fullTitle} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={ogImage} />

        <link rel="icon" href={href('/favicon.png')} type="image/png" />
        <link rel="apple-touch-icon" href={href('/apple-touch-icon.png')} />
        <link rel="manifest" href={href('/site.webmanifest')} />
        <link rel="preload" href={href('/fonts/nunito-400.woff')} as="font" type="font/woff" crossOrigin="anonymous" />
        <link rel="preload" href={href('/fonts/nunito-800.woff')} as="font" type="font/woff" crossOrigin="anonymous" />
        <link rel="stylesheet" href={href(assets.css)} />
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <script src={href(assets.js)} defer />
        {structured.map((data, i) => (
          <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
        ))}
      </head>
      <body data-page={meta.path}>
        <a className="skip-link" href="#contenu">
          Aller au contenu
        </a>
        <Header current={meta.path} />
        <main id="contenu" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

function Logo() {
  return <img src={href('/images/finito-logo.png')} alt="FINITO" width={112} height={24} className="logo" />;
}

function Header({ current }: { current: string }) {
  return (
    <header className="header" data-header>
      <div className="header__inner container">
        <a className="header__brand" href={href('/')} aria-label="FINITO, accueil">
          <Logo />
        </a>
        <nav className="header__nav" aria-label="Navigation principale">
          <ul>
            {NAV.map((item) => (
              <li key={item.path}>
                <a href={href(item.path)} aria-current={current === item.path ? 'page' : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn--primary btn--small header__cta" href={href('/#telecharger')}>
          {config.appStoreUrl || config.playStoreUrl ? 'Télécharger' : 'Bientôt disponible'}
        </a>
        <button className="header__burger" type="button" aria-expanded="false" aria-controls="menu-mobile" data-menu-toggle>
          <span className="sr-only">Ouvrir le menu</span>
          <span className="burger" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>
      <div className="mobile-menu" id="menu-mobile" data-menu hidden>
        <nav aria-label="Navigation mobile">
          <ul>
            <li style={{ ['--i' as string]: 0 }}>
              <a href={href('/')} aria-current={current === '/' ? 'page' : undefined}>
                Accueil
              </a>
            </li>
            {NAV.map((item, i) => (
              <li key={item.path} style={{ ['--i' as string]: i + 1 }}>
                <a href={href(item.path)} aria-current={current === item.path ? 'page' : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu__foot">
          <StoreButtons compact />
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const social = Object.entries(config.social).filter(([, url]) => Boolean(url)) as [string, string][];
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo />
          <p>
            L’application qui te dit combien tu peux dépenser aujourd’hui sans mettre ta fin de mois en danger.
          </p>
          <p className="footer__disclaimer">
            FINITO est un outil d’aide à la gestion d’un budget personnel. Ce n’est ni une banque, ni un service de paiement, ni un
            service de conseil financier.
          </p>
        </div>
        <FooterCol
          title="Produit"
          links={[
            ['/', 'Accueil'],
            ['/fonctionnalites/', 'Fonctionnalités'],
            ['/fonctionnalites/#budget-du-jour', 'Budget du jour'],
            ['/fonctionnalites/#simulation', 'Simulation d’achat'],
            ['/faq/', 'Questions fréquentes'],
          ]}
        />
        <FooterCol
          title="Confiance"
          links={[
            ['/securite/', 'Confidentialité et sécurité'],
            ['/politique-de-confidentialite/', 'Politique de confidentialité'],
            ['/securite/#supprimer', 'Supprimer tes données'],
          ]}
        />
        <FooterCol
          title="Légal"
          links={[
            ['/mentions-legales/', 'Mentions légales'],
            ['/cgu/', 'Conditions d’utilisation'],
            ['/contact/', 'Contact et assistance'],
          ]}
        />
      </div>
      <div className="container footer__bottom">
        <p>
          © {year} {config.brandDomain}. Tous droits réservés.
        </p>
        <div className="footer__right">
          {social.length > 0 ? (
            <ul className="footer__social" aria-label="Réseaux sociaux">
              {social.map(([name, url]) => (
                <li key={name}>
                  <a href={url} rel="me noopener" target="_blank">
                    {name}
                    <span className="sr-only"> (nouvel onglet)</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
          <p>Sans publicité, sans pistage, sans cookie.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div className="footer__col">
      <h2 className="footer__title">{title}</h2>
      <ul>
        {links.map(([path, label]) => (
          <li key={path}>
            <a href={href(path)}>{label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Briques de page                                                     */
/* ------------------------------------------------------------------ */

export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <section className="page-hero">
      <div className="page-hero__glow" data-parallax="-0.12" aria-hidden="true" />
      <div className="container page-hero__inner">
        <p className="eyebrow reveal">{eyebrow}</p>
        <h1 className="page-hero__title reveal" style={{ ['--d' as string]: '60ms' }}>
          {title}
        </h1>
        {lead ? (
          <p className="lead reveal" style={{ ['--d' as string]: '120ms' }}>
            {lead}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, lead, id, center }: { eyebrow?: string; title: ReactNode; lead?: ReactNode; id?: string; center?: boolean }) {
  return (
    <div className={['section-head', center ? 'section-head--center' : ''].join(' ')}>
      {eyebrow ? <p className="eyebrow reveal">{eyebrow}</p> : null}
      <h2 id={id} className="section-title reveal" style={{ ['--d' as string]: '60ms' }}>
        {title}
      </h2>
      {lead ? (
        <p className="lead reveal" style={{ ['--d' as string]: '120ms' }}>
          {lead}
        </p>
      ) : null}
    </div>
  );
}

/** Lien de retour vers une autre page, avec flèche. */
export function MoreLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <a className="more-link" href={href(to)}>
      {children}
      <Icon name="arrowRight" size={18} />
    </a>
  );
}
