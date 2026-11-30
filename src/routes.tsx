import type { ReactElement } from 'react';

import type { PageMeta } from './components/Layout';
import { absoluteUrl, config } from './config';
import { ALL_FAQ } from './content/faq';
import { Contact } from './pages/Contact';
import { FaqPage } from './pages/FaqPage';
import { Features } from './pages/Features';
import { Home } from './pages/Home';
import { LegalNotice } from './pages/LegalNotice';
import { NotFound } from './pages/NotFound';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { Security } from './pages/Security';
import { Terms } from './pages/Terms';

export interface Route {
  meta: PageMeta;
  render: () => ReactElement;
  /** Fichier de sortie, relatif à dist/. */
  file: string;
  /** Présente dans le sitemap. */
  sitemap: boolean;
  priority?: number;
}

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'FINITO',
  url: absoluteUrl('/'),
  logo: absoluteUrl('/images/icon-512.png'),
  ...(config.contactEmail ? { email: config.contactEmail } : {}),
};

const app = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'FINITO',
  operatingSystem: 'iOS, Android',
  applicationCategory: 'FinanceApplication',
  inLanguage: 'fr',
  description:
    'Application de budget personnel qui calcule combien tu peux dépenser aujourd’hui sans compromettre ta fin de mois.',
  url: absoluteUrl('/'),
  image: absoluteUrl('/images/icon-512.png'),
  ...(config.appStoreUrl || config.playStoreUrl
    ? { downloadUrl: [config.appStoreUrl, config.playStoreUrl].filter(Boolean) }
    : {}),
};

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'FINITO',
  url: absoluteUrl('/'),
  inLanguage: 'fr-FR',
};

const faqPage = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: ALL_FAQ.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a.join(' ') },
  })),
};

export const routes: Route[] = [
  {
    file: 'index.html',
    sitemap: true,
    priority: 1,
    meta: {
      path: '/',
      title: 'FINITO — Application de budget personnel et budget du jour',
      description:
        'FINITO calcule ton budget du jour : ton argent, moins tes prélèvements jusqu’à la paie, réparti jour par jour. Suivi des dépenses et simulation d’achat.',
      jsonLd: [website, organization, app],
    },
    render: () => <Home />,
  },
  {
    file: 'fonctionnalites/index.html',
    sitemap: true,
    priority: 0.9,
    meta: {
      path: '/fonctionnalites/',
      crumb: 'Fonctionnalités',
      title: 'Fonctionnalités de l’application de budget',
      description:
        'Budget du jour, santé du budget, suivi des dépenses, charges fixes, revenus, calendrier, simulation d’achat et profils : tout ce que fait FINITO.',
    },
    render: () => <Features />,
  },
  {
    file: 'securite/index.html',
    sitemap: true,
    priority: 0.8,
    meta: {
      path: '/securite/',
      crumb: 'Confidentialité et sécurité',
      title: 'Confidentialité et sécurité de tes données',
      description:
        'Données enregistrées sur ton téléphone, pas de compte, pas de publicité ni de pistage. Ce que FINITO fait exactement de tes données, et comment les supprimer.',
    },
    render: () => <Security />,
  },
  {
    file: 'faq/index.html',
    sitemap: true,
    priority: 0.8,
    meta: {
      path: '/faq/',
      crumb: 'FAQ',
      title: 'Questions fréquentes',
      description:
        'Comment fonctionne le budget du jour ? Peut-on créer plusieurs budgets ? Les données sont-elles sécurisées ? Toutes les réponses sur l’application FINITO.',
      jsonLd: [faqPage],
    },
    render: () => <FaqPage />,
  },
  {
    file: 'contact/index.html',
    sitemap: true,
    priority: 0.6,
    meta: {
      path: '/contact/',
      crumb: 'Contact',
      title: 'Contact et assistance',
      description: 'Une question sur FINITO, besoin d’aide ou une demande sur tes données personnelles ? Écris à l’équipe FINITO.',
    },
    render: () => <Contact />,
  },
  {
    file: 'politique-de-confidentialite/index.html',
    sitemap: true,
    priority: 0.5,
    meta: {
      path: '/politique-de-confidentialite/',
      crumb: 'Politique de confidentialité',
      title: 'Politique de confidentialité',
      description: 'Politique de confidentialité de l’application FINITO et du site : données traitées, finalités, durées de conservation et droits.',
    },
    render: () => <PrivacyPolicy />,
  },
  {
    file: 'cgu/index.html',
    sitemap: true,
    priority: 0.4,
    meta: {
      path: '/cgu/',
      crumb: 'CGU',
      title: 'Conditions générales d’utilisation',
      description: 'Conditions générales d’utilisation de l’application FINITO, outil d’aide à la gestion d’un budget personnel.',
    },
    render: () => <Terms />,
  },
  {
    file: 'mentions-legales/index.html',
    sitemap: true,
    priority: 0.3,
    meta: {
      path: '/mentions-legales/',
      crumb: 'Mentions légales',
      title: 'Mentions légales',
      description: 'Mentions légales du site FINITO : éditeur, directeur de la publication, hébergeur et propriété intellectuelle.',
    },
    render: () => <LegalNotice />,
  },
  {
    file: '404.html',
    sitemap: false,
    meta: {
      path: '/404.html',
      title: 'Page introuvable',
      description: 'Cette page n’existe pas ou a été déplacée.',
      noindex: true,
    },
    render: () => <NotFound />,
  },
];
