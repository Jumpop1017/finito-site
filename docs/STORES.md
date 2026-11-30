# Préparation des fiches App Store et Google Play

Remplace `SITE_URL` par l’adresse définitive du site.

## Adresses

| Champ | Valeur |
| --- | --- |
| Privacy Policy URL (Apple) / Règles de confidentialité (Google) | `SITE_URL/politique-de-confidentialite/` |
| Support URL (Apple) / Site web, e-mail (Google) | `SITE_URL/contact/` et `CONTACT_EMAIL` |
| Marketing URL (Apple, facultatif) | `SITE_URL/` |
| Conditions d’utilisation (EULA personnalisé, facultatif) | `SITE_URL/cgu/` |
| Suppression des données (Google, si demandé) | `SITE_URL/securite/#supprimer` |

## Apple — App Privacy (proposition à vérifier)

Apple considère qu’une donnée est « collectée » si elle quitte l’appareil et reste accessible au développeur au-delà du traitement en temps réel de la demande.

- **Sans connexion bancaire** (cas actuel, `BANK_SYNC=soon`) : aucune donnée ne quitte le téléphone → **« Data Not Collected »**.
- **Avec connexion bancaire ouverte** : les opérations ne font que transiter, mais le serveur garde un identifiant Powens et un jeton d’accès liés à l’utilisateur. Réponse prudente : *Financial Info → Other Financial Info* et *Identifiers → User ID*, usage **App Functionality**, **non lié à l’identité** (pas de compte, pas de nom), **pas de pistage**. À valider au moment d’ouvrir la fonction.
- Tracking (ATT) : **non**.
- Chiffrement : `usesNonExemptEncryption: false` est déjà dans `app.json` (HTTPS standard uniquement).

## Google Play — Sécurité des données (proposition à vérifier)

- Sans connexion bancaire : **aucune donnée collectée ni partagée**.
- Avec connexion bancaire : *Informations financières → Autres informations financières* (collectées, traitées de manière éphémère côté serveur, obligatoires pour la fonction, facultatives pour l’app) ; *Identifiants de l’appareil ou autres* (identifiant Powens). Données chiffrées en transit : **oui**. Possibilité de demander la suppression : **oui** (dans l’app et via le contact).
- Pas de compte → la règle « suppression du compte » ne s’applique pas, mais l’adresse `/securite/#supprimer` peut être fournie.

## Textes de fiche (base)

**Sous-titre (30 caractères max)** : Ton budget du jour, simplement

**Description courte (Google, 80 caractères)** : Sache combien tu peux dépenser aujourd’hui sans mettre ta fin de mois en danger.

**Description** : reprendre les sections de la page Fonctionnalités (budget du jour, santé du budget, ajout rapide, charges fixes, revenus, calendrier, simulation, profils) et la page Confidentialité (données sur le téléphone, sans compte, sans pub ni pistage). Toujours préciser : « FINITO est un outil d’aide à la gestion d’un budget personnel ; ce n’est ni une banque ni un conseil financier. »

**Catégorie** : Finance.
