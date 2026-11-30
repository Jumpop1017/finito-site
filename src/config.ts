/**
 * Configuration du site.
 *
 * Tout ce qui dépend du déploiement ou de l'identité légale de l'éditeur vient des variables
 * d'environnement (fichier `.env` en local, « Variables » du dépôt GitHub en production).
 * Rien ici n'est secret : ces valeurs finissent dans les pages publiques.
 *
 * Une valeur absente n'est JAMAIS inventée : la page affiche un marqueur « À compléter »
 * et la compilation liste tout ce qui manque (voir `ToFill`).
 */

const env = (name: string): string | null => {
  const value = process.env[name]?.trim();
  return value ? value : null;
};

/** Adresse publique du site, sans barre finale, sous-dossier compris s'il y en a un. */
const siteUrl = (env('SITE_URL') ?? 'https://finito.cash').replace(/\/+$/, '');

/** Sous-dossier quand le site est servi depuis https://utilisateur.github.io/depot/ (sinon vide). */
const basePath = (env('BASE_PATH') ?? '').replace(/\/+$/, '').replace(/^(?!\/)(.+)/, '/$1');

export type BankSyncStatus = 'soon' | 'available';

export const config = {
  siteUrl,
  basePath,
  /** Domaine personnalisé pour GitHub Pages (crée le fichier CNAME). */
  customDomain: env('CUSTOM_DOMAIN'),

  brand: 'FINITO',
  brandDomain: 'FINITO.cash',
  locale: 'fr_FR',

  /** Adresse e-mail publique de contact et d'assistance (utilisable dans les fiches des stores). */
  contactEmail: env('CONTACT_EMAIL'),
  /** Adresse dédiée aux demandes sur les données personnelles (par défaut : l'adresse de contact). */
  privacyEmail: env('PRIVACY_EMAIL') ?? env('CONTACT_EMAIL'),
  /** Point d'envoi du formulaire de contact (ex. https://formspree.io/f/xxxxxxx). */
  formEndpoint: env('FORM_ENDPOINT'),
  /** Nom du service qui reçoit les messages du formulaire (cité dans la politique de confidentialité). */
  formProvider: env('FORM_PROVIDER') ?? 'Formspree',

  /** Liens des fiches stores. Tant qu'ils sont vides, les boutons affichent « Bientôt ». */
  appStoreUrl: env('APP_STORE_URL'),
  playStoreUrl: env('PLAY_STORE_URL'),

  /** Connexion bancaire Powens : développée dans l'app, ouverte au public seulement quand le contrat de production est actif. */
  bankSync: (env('BANK_SYNC') === 'available' ? 'available' : 'soon') as BankSyncStatus,

  /** Phrase sur le prix, affichée dans la FAQ et les CGU. */
  pricing: env('PRICING_TEXT'),

  /** Réseaux sociaux (facultatifs). */
  social: {
    instagram: env('SOCIAL_INSTAGRAM'),
    tiktok: env('SOCIAL_TIKTOK'),
    x: env('SOCIAL_X'),
    linkedin: env('SOCIAL_LINKEDIN'),
  },

  /** Identité légale (mentions légales, politique de confidentialité, CGU). */
  legal: {
    publisherName: env('PUBLISHER_NAME'),
    legalStatus: env('PUBLISHER_STATUS'),
    address: env('PUBLISHER_ADDRESS'),
    siret: env('PUBLISHER_SIRET'),
    vat: env('PUBLISHER_VAT'),
    phone: env('PUBLISHER_PHONE'),
    publicationDirector: env('PUBLICATION_DIRECTOR'),
    mediatorName: env('MEDIATOR_NAME'),
    mediatorUrl: env('MEDIATOR_URL'),
    host: {
      name: env('HOST_NAME') ?? 'GitHub, Inc. (service GitHub Pages)',
      address: env('HOST_ADDRESS') ?? '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis',
      phone: env('HOST_PHONE'),
      contact: env('HOST_CONTACT') ?? 'https://support.github.com',
    },
  },

  /** Date affichée en tête des documents légaux. À changer à chaque modification de leur contenu. */
  legalUpdatedAt: '30 novembre 2026',
} as const;

/** Lien interne, préfixé par le sous-dossier éventuel. `href('/faq/')` → `/depot/faq/`. */
export function href(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return `${config.basePath}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * Adresse absolue d'une page (balises canonical, Open Graph, sitemap).
 * SITE_URL contient déjà le sous-dossier éventuel (ex. https://utilisateur.github.io/finito-site).
 */
export function absoluteUrl(path: string): string {
  return `${config.siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
}
