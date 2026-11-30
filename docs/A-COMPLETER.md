# Informations à compléter avant publication

Chaque information manquante apparaît sur le site dans un encadré orange **[À compléter : …]**. `npm run build` liste celles qui restent. Rien n’a été inventé.

## Identité de l’éditeur (variables d’environnement)

| Information | Variable | Pages |
| --- | --- | --- |
| Nom de l’éditeur (toi ou ta société) | `PUBLISHER_NAME` | Mentions légales, Politique, CGU |
| Statut juridique (entrepreneur individuel, SAS…) | `PUBLISHER_STATUS` | Mentions légales, Politique |
| Adresse postale | `PUBLISHER_ADDRESS` | Mentions légales, Politique |
| SIRET (si activité professionnelle) | `PUBLISHER_SIRET` | Mentions légales |
| TVA intracommunautaire (si assujetti) | `PUBLISHER_VAT` | Mentions légales |
| Téléphone | `PUBLISHER_PHONE` | Mentions légales |
| Directeur de la publication | `PUBLICATION_DIRECTOR` | Mentions légales |
| E-mail de contact et d’assistance | `CONTACT_EMAIL` | Contact, Mentions, Politique, Sécurité |
| Point d’envoi du formulaire | `FORM_ENDPOINT` | Contact |
| Téléphone de l’hébergeur (LCEN) | `HOST_PHONE` | Mentions légales |
| Médiateur de la consommation | `MEDIATOR_NAME`, `MEDIATOR_URL` | CGU |
| Prix / gratuité | `PRICING_TEXT` | CGU, FAQ |
| Liens des fiches stores | `APP_STORE_URL`, `PLAY_STORE_URL` | Partout (boutons) |

> Si tu publies en tant que particulier sans activité professionnelle, la loi permet de ne pas publier ton adresse personnelle (identité tenue à disposition de l’hébergeur). Mais dès que l’app est commercialisée, l’activité est professionnelle : statut, SIRET et médiateur deviennent nécessaires. À valider avec un professionnel.

## Informations techniques à vérifier (texte dans le code)

| Information | Où la trouver | Fichier |
| --- | --- | --- |
| Région du projet Supabase | Tableau de bord Supabase → Project Settings → General | `src/pages/Security.tsx`, `src/pages/PrivacyPolicy.tsx` |
| Durée de conservation des journaux Supabase | Documentation Supabase pour ton plan | `src/pages/PrivacyPolicy.tsx` |
| Durée de purge des liens bancaires inactifs | Décision à prendre, puis à programmer côté serveur (ex. 90 jours sans synchro) | `Security.tsx`, `PrivacyPolicy.tsx` |
| Rôle de Powens (sous-traitant ou responsable distinct) | Contrat Powens | `PrivacyPolicy.tsx` |
| Encadrement des transferts hors UE (DPF / clauses types) | Pages légales de GitHub, Supabase, Formspree | `PrivacyPolicy.tsx` |
| Export des données dans l’app (oui / non) | Décision produit | `PrivacyPolicy.tsx` |

Une fois l’information connue, remplace le composant `<ToFill label="…" />` correspondant par le texte définitif.

## À confirmer

- **Domaine** : le site suppose `https://finito.cash` (variable `SITE_URL`). À ajuster si le domaine n’est pas encore acheté.
- **Connexion bancaire** : présentée comme « Bientôt » (`BANK_SYNC=soon`) tant que le contrat Powens de production n’est pas actif.
- **Date de mise à jour** des documents légaux : `legalUpdatedAt` dans `src/config.ts`.
