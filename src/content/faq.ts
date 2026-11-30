import { config } from '../config';

export interface FaqItem {
  id: string;
  q: string;
  /** Un paragraphe par élément. */
  a: string[];
  /** Mis en avant sur la page d'accueil. */
  home?: boolean;
}

export interface FaqGroup {
  title: string;
  items: FaqItem[];
}

const soon = config.bankSync === 'soon';
const stores = config.appStoreUrl || config.playStoreUrl;

export const FAQ: FaqGroup[] = [
  {
    title: 'Découvrir FINITO',
    items: [
      {
        id: 'quest-ce-que-finito',
        home: true,
        q: 'Qu’est-ce que FINITO ?',
        a: [
          'FINITO est une application mobile de budget personnel. Elle répond à une seule question : combien puis-je dépenser aujourd’hui sans mettre ma fin de mois en danger ?',
          'Elle prend l’argent de ton compte, met de côté les prélèvements qui tombent avant ta prochaine paie, puis partage le reste en parts égales jusqu’à cette paie. Le résultat, c’est ton budget du jour.',
        ],
      },
      {
        id: 'comment-ca-marche',
        q: 'Comment fonctionne l’application ?',
        a: [
          'Au premier lancement, FINITO te demande deux choses : l’argent sur ton compte et le jour de ta paie. Ensuite, tu notes tes dépenses avec le bouton « + » et tu ajoutes tes charges fixes et tes revenus dans l’onglet Mois.',
          'L’app se compose de trois onglets : Aujourd’hui (ton budget du jour et la santé de ton budget), Mois (calendrier, historique, charges et revenus) et Simuler (tester un achat avant de le faire).',
        ],
      },
      {
        id: 'appareils',
        home: true,
        q: 'Sur quels appareils est-elle disponible ?',
        a: stores
          ? ['FINITO est disponible sur smartphone, sur iPhone et sur Android, depuis l’App Store et Google Play.']
          : [
              'FINITO est conçue pour les smartphones iPhone et Android. Elle n’est pas encore publiée sur l’App Store ni sur Google Play : les liens de téléchargement apparaîtront sur ce site dès la sortie.',
              'Il n’existe pas de version pour tablette ni de version web.',
            ],
      },
      {
        id: 'gratuite',
        home: true,
        q: 'L’application est-elle gratuite ?',
        a: config.pricing
          ? [config.pricing]
          : [
              'La version actuelle de FINITO ne contient ni abonnement, ni achat intégré, ni publicité. Les conditions de distribution (gratuite ou payante) seront précisées ici au moment de la sortie sur les stores.',
            ],
      },
    ],
  },
  {
    title: 'Ton budget au quotidien',
    items: [
      {
        id: 'creer-un-budget',
        q: 'Comment créer un budget ?',
        a: [
          'Il n’y a pas de catégories à remplir ni d’enveloppes à préparer. Tu indiques l’argent sur ton compte et la date de ta prochaine paie (tu peux aussi indiquer son montant habituel). FINITO calcule aussitôt ton budget du jour.',
          'Pour un budget juste, ajoute ensuite tes charges fixes (loyer, abonnements, assurances, crédits, factures…) dans Mois, puis Charges : celles qui tombent avant ta paie sont mises de côté automatiquement.',
          'Tu veux d’abord voir à quoi ça ressemble ? Au premier lancement, « Voir avec des données d’exemple » remplit l’app avec un exemple complet.',
        ],
      },
      {
        id: 'suivre-ses-depenses',
        q: 'Comment suivre ses dépenses ?',
        a: [
          'Touche le « + » en bas de l’écran, tape le montant, choisis une catégorie (Courses, Transport, Loisirs, Santé, Shopping ou Autres) et enregistre. Avant d’enregistrer, FINITO te montre ce qu’il te restera aujourd’hui et ce que deviendra ton budget dès demain.',
          'Toutes tes opérations se retrouvent dans Mois : jour par jour dans le calendrier, ou dans l’historique avec une recherche et des filtres. Une erreur ? Touche l’opération pour la retirer : tout se recalcule.',
        ],
      },
      {
        id: 'budget-quotidien',
        home: true,
        q: 'Comment fonctionne le budget quotidien ?',
        a: [
          'Budget du jour = (argent sur ton compte au début de la journée − prélèvements prévus avant ta paie) ÷ nombre de jours jusqu’à ta paie, jour de paie inclus. Il reste fixe toute la journée.',
          'Si tu dépenses plus que prévu, la différence est reprise sur les jours suivants ; si tu dépenses moins, elle leur est redonnée. La ligne « Dès demain » te montre le nouveau budget par jour.',
          'Les revenus à venir ne sont comptés qu’une fois reçus, par prudence. C’est un montant indicatif, calculé à partir des informations que tu as saisies.',
        ],
      },
      {
        id: 'plusieurs-budgets',
        q: 'Peut-on créer plusieurs budgets ?',
        a: [
          'Oui, jusqu’à 3 profils (par exemple Perso, Couple et Pro). Chacun a son propre solde, ses dépenses, ses charges, ses revenus, ses réglages et son historique. Tu passes de l’un à l’autre en touchant la puce de profil en haut de l’écran Aujourd’hui.',
        ],
      },
      {
        id: 'simulation-achat',
        q: 'Comment fonctionne la simulation d’achat ?',
        a: [
          'Dans l’onglet Simuler, entre jusqu’à 5 achats. FINITO compare leur total à l’argent dont tu disposes jusqu’à ta prochaine paie et te donne un verdict : « ça passe » s’il te reste au moins la moitié, « serré » entre 25 et 50 %, « très juste » en dessous de 25 %, ou « ça ne passe pas ».',
          'C’est un test à blanc : rien n’est enregistré dans ton vrai budget.',
        ],
      },
      {
        id: 'sante-du-budget',
        q: 'Que signifie la santé du budget ?',
        a: [
          'C’est une note de 0 à 100 %, accompagnée d’un petit visage, qui résume ta situation : vert à partir de 50 %, orange de 25 à 50 %, rouge en dessous. À 0 %, il n’y a plus rien à dépenser jusqu’à la paie : c’est « Finito ».',
          'Elle baisse si tu dépenses plus vite que prévu depuis ta paie, s’il te reste peu par jour par rapport à tes dépenses habituelles, ou si tu dépasses nettement ton budget du jour.',
        ],
      },
    ],
  },
  {
    title: 'Tes données',
    items: [
      {
        id: 'securite',
        home: true,
        q: 'Les données financières sont-elles sécurisées ?',
        a: [
          'Tout ce que tu saisis est enregistré sur ton téléphone, dans l’espace de stockage de l’application. Il n’y a pas de compte FINITO, et sans banque connectée rien n’est envoyé sur Internet.',
          soon
            ? 'La connexion bancaire, facultative et pas encore ouverte au public, passe par Powens, un établissement de paiement agréé : tes identifiants bancaires sont saisis chez Powens, jamais dans FINITO. Le détail est sur la page Confidentialité et sécurité.'
            : 'La connexion bancaire, facultative, passe par Powens, un établissement de paiement agréé : tes identifiants bancaires sont saisis chez Powens, jamais dans FINITO. Le détail est sur la page Confidentialité et sécurité.',
          'FINITO n’ajoute pas de chiffrement propre aux données enregistrées sur le téléphone : elles bénéficient des protections du système (code de verrouillage, isolement des applications). Le code secret du lien bancaire, lui, est rangé dans le coffre sécurisé du téléphone.',
        ],
      },
      {
        id: 'tiers',
        q: 'Les données sont-elles transmises à des tiers ?',
        a: [
          'Sans banque connectée, non : rien ne quitte ton téléphone. FINITO n’affiche aucune publicité, n’utilise aucun outil de pistage ou de mesure d’audience, et ne vend ni ne partage aucune donnée.',
          'Si tu connectes ta banque, deux prestataires interviennent : Powens, qui accède à tes comptes avec ton accord, et Supabase, qui héberge le petit serveur faisant le lien entre Powens et l’app. Ce serveur ne conserve qu’une clé d’accès Powens, pas tes opérations.',
        ],
      },
      {
        id: 'supprimer',
        q: 'Peut-on supprimer ses données ?',
        a: [
          'Oui, à tout moment, depuis l’app : Réglages, puis « Effacer toutes mes données ». Pour un seul profil : touche ta puce de profil, puis le crayon, puis « Supprimer ce profil ». Supprimer l’application efface aussi toutes ses données du téléphone.',
          'Si ta banque est connectée, « Déconnecter ma banque », la suppression du profil ou l’effacement complet suppriment aussi l’accès chez Powens et sur le serveur.',
        ],
      },
      {
        id: 'banque',
        q: 'Faut-il connecter sa banque ?',
        a: [
          'Non. FINITO fonctionne entièrement sans banque : tu notes tes dépenses à la main et tu corriges ton solde si besoin dans Réglages.',
          soon
            ? 'La connexion bancaire est développée et sera proposée en option dès que le service sera ouvert au public. Elle mettra à jour ton solde et tes opérations automatiquement.'
            : 'Si tu la connectes, ton solde et tes opérations se mettent à jour automatiquement, à l’ouverture de l’app ou quand tu tires l’écran Aujourd’hui vers le bas.',
        ],
      },
      {
        id: 'conseil',
        q: 'FINITO me donne-t-il des conseils financiers ?',
        a: [
          'Non. FINITO est un outil de calcul et de suivi : il applique des règles simples et transparentes (le détail est dans l’app, « Comment c’est calculé ? ») aux informations que tu saisis. Ce n’est ni une banque, ni un service de paiement, ni un service de conseil financier ou en investissement.',
        ],
      },
    ],
  },
];

export const ALL_FAQ: FaqItem[] = FAQ.flatMap((g) => g.items);
