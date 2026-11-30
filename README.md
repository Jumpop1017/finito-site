# FINITO — site officiel

Site commercial et institutionnel de **FINITO.cash**, l’application mobile qui calcule combien tu peux dépenser aujourd’hui sans compromettre ta fin de mois.

- 8 pages : Accueil, Fonctionnalités, Confidentialité et sécurité, FAQ, Contact et assistance, Politique de confidentialité, CGU, Mentions légales (+ page 404).
- Contenu fidèle à l’app `finito-v2` (fonctionnalités, règles de calcul, traitement des données) : voir [docs/AUDIT.md](docs/AUDIT.md).
- Direction artistique reprise de l’app : fond `#182B24`, accent `#D6C5A3`, texte `#F4EFE5`, police Nunito, visage de santé du budget, anneau « liquide ».
- Pages statiques pré-rendues (rapides, bien référencées, lisibles sans JavaScript), animations discrètes, parallaxe légère, transitions entre pages, `prefers-reduced-motion` respecté.
- Aucun cookie, aucun traceur, aucune ressource tierce (polices hébergées sur le site).

## Démarrage rapide

Prérequis : **Node.js 20.11 ou plus récent** (22 recommandé).

```powershell
git clone https://github.com/TON-PSEUDO/finito-site.git
cd finito-site
npm install
copy .env.example .env      # macOS / Linux : cp .env.example .env
npm run dev                 # http://localhost:5173, recharge à chaque modification
```

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement avec rechargement automatique |
| `npm run build` | Compilation de production dans `dist/` (liste aussi les informations à compléter) |
| `npm run preview` | Aperçu de `dist/` sur http://localhost:4173 |
| `npm run lint` | Vérification TypeScript + contrôles qualité (secrets, liens, images, débogage) |
| `npm test` | Compile puis vérifie pages, liens, ancres, SEO, accessibilité de base, règles de calcul |
| `npm run typecheck` | Vérification TypeScript seule |

## Choix techniques

| Besoin | Solution | Pourquoi |
| --- | --- | --- |
| Pages | React + TypeScript rendus **en HTML statique** à la compilation (`scripts/build.tsx`) | Composants réutilisables, contenu indexable, aucun framework à charger côté visiteur |
| Interactions | Un script TypeScript de ~9 Ko (`src/client/`) | Menu, apparitions (Intersection Observer), parallaxe (`transform`), démos, formulaire |
| Styles | CSS moderne (variables, `clamp()`, grilles), regroupé et minifié par esbuild | Pas de dépendance d’interface |
| Transitions de pages | View Transitions natives du navigateur (`@view-transition`) | Fluide, sans bloquer la navigation ; sans effet sur les navigateurs non compatibles |
| Hébergement | GitHub Pages (site entièrement statique) | Gratuit, HTTPS, déploiement automatique |
| Formulaire | Service Formspree (ou compatible), configuré par `FORM_ENDPOINT` | Envoi réel sans serveur à maintenir |

Le cahier des charges suggérait Motion (Framer Motion) : il n’est pas utilisé, car il imposerait de charger React dans le navigateur (≈ 60 Ko de plus) pour des effets que le CSS et quelques lignes de script font aussi bien. Dépendances : `react`, `react-dom` (rendu à la compilation uniquement), `esbuild`, `tsx`, `typescript`.

```
src/
  pages/        une page = un composant (Home, Features, Security, FaqPage, Contact, PrivacyPolicy, Terms, LegalNotice, NotFound)
  components/   en-tête, pied de page, reproductions d’écrans de l’app (AppUI), icônes, FAQ, documents légaux
  content/      textes de la FAQ
  client/       script du navigateur (animations, démos, formulaire)
  styles/       CSS
  config.ts     toute la configuration (lue dans les variables d’environnement)
  routes.tsx    pages, titres, descriptions, données structurées
scripts/        compilation, serveur de dev, aperçu, lint
tests/          tests (node:test)
public/         polices, images, favicon (copiés tels quels)
docs/           audit, informations à compléter, conformité, stores, rapport de tests
```

## Configuration

Tout se règle par variables d’environnement, décrites dans [`.env.example`](.env.example) : adresse du site, e-mail de contact, formulaire, liens des stores, identité légale de l’éditeur, médiateur, réseaux sociaux.

- En local : fichier `.env` (ignoré par Git).
- En production : **Settings → Secrets and variables → Actions → Variables** du dépôt GitHub, avec les mêmes noms.

Rien n’est inventé : une valeur absente apparaît sur le site sous la forme **[À compléter : …]** (encadré orange) et la compilation affiche la liste de ce qui manque. Liste commentée : [docs/A-COMPLETER.md](docs/A-COMPLETER.md).

L’identité légale passe par ces variables plutôt que par le code pour que le dépôt puisse rester public sans contenir d’informations personnelles.

### Formulaire de contact

1. Crée un compte sur [formspree.io](https://formspree.io), puis un formulaire qui envoie vers ton adresse d’assistance.
2. Copie son adresse (`https://formspree.io/f/xxxxxxx`) dans `FORM_ENDPOINT`.
3. Dans les réglages Formspree : désactive le reCAPTCHA (le site envoie en AJAX et utilise déjà un champ piège `_gotcha`), et ajoute ton domaine dans les domaines autorisés.

Sans `FORM_ENDPOINT`, le formulaire est désactivé et affiche l’adresse e-mail : le site n’affiche jamais un faux message de succès.

### Remplacer les maquettes par des captures

Les écrans affichés (`src/components/AppUI.tsx`) sont des reproductions en HTML de l’app, avec ses couleurs, ses composants et ses données d’exemple (budget du jour 38,00 €, il reste 24,50 €). Pour utiliser de vraies captures : place-les dans `public/images/` et remplace le contenu d’un `<PhoneFrame>` par `<img src={href('/images/capture.png')} alt="…" />`.

### Badges des stores

Les boutons « Bientôt sur l’App Store / Google Play » deviennent des liens dès que `APP_STORE_URL` et `PLAY_STORE_URL` sont renseignés. Pour les badges officiels, télécharge-les depuis les pages marketing d’Apple et de Google et respecte leurs règles d’utilisation.

## Publication sur GitHub Pages

1. Crée un dépôt sur GitHub (par exemple `finito-site`), puis :
   ```powershell
   git init
   git add .
   git commit -m "Site officiel FINITO"
   git branch -M main
   git remote add origin https://github.com/TON-PSEUDO/finito-site.git
   git push -u origin main
   ```
2. Dans le dépôt : **Settings → Pages → Build and deployment → Source : GitHub Actions**.
3. Dans **Settings → Secrets and variables → Actions → Variables**, ajoute au minimum `SITE_URL`, `CONTACT_EMAIL`, `FORM_ENDPOINT` et les informations légales.
   - Sans domaine : `SITE_URL=https://TON-PSEUDO.github.io/finito-site` et `BASE_PATH=/finito-site`.
   - Avec domaine : `SITE_URL=https://finito.cash`, `CUSTOM_DOMAIN=finito.cash`, `BASE_PATH` vide ; puis **Settings → Pages → Custom domain**, et chez ton registraire les enregistrements DNS indiqués par GitHub. Coche « Enforce HTTPS ».
4. Chaque push sur `main` lance `.github/workflows/deploy.yml` : lint, tests, compilation, publication. Suivi dans l’onglet **Actions**.
5. Après la première installation locale, ajoute `package-lock.json` au dépôt (`git add package-lock.json`) : les compilations seront plus rapides et reproductibles.

Après la mise en ligne : déclare le site dans [Google Search Console](https://search.google.com/search-console) et soumets `https://…/sitemap.xml`.

## Adresses pour les stores

| Champ | Adresse |
| --- | --- |
| Politique de confidentialité | `SITE_URL/politique-de-confidentialite/` |
| Assistance (Support URL) | `SITE_URL/contact/` |
| Conditions d’utilisation | `SITE_URL/cgu/` |
| Suppression des données | `SITE_URL/securite/#supprimer` |
| Site marketing | `SITE_URL/` |

Réponses préparées pour « App Privacy » (Apple) et « Sécurité des données » (Google Play) : [docs/STORES.md](docs/STORES.md).

## Avant de publier

- [ ] Toutes les informations de [docs/A-COMPLETER.md](docs/A-COMPLETER.md) renseignées (la compilation n’affiche plus d’avertissement)
- [ ] Points de [docs/CONFORMITE.md](docs/CONFORMITE.md) validés, idéalement par un juriste
- [ ] Domaine `finito.cash` confirmé (ou `SITE_URL` adapté)
- [ ] Formulaire testé en conditions réelles (un message reçu)
- [ ] `BANK_SYNC=available` seulement quand la connexion bancaire est réellement ouverte au public

## Licence

Code et contenus © FINITO.cash, tous droits réservés. Police Nunito sous licence SIL Open Font License 1.1 (`public/fonts/OFL-Nunito.txt`).
