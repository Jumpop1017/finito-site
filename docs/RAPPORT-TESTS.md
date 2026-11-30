# Rapport de tests — 30 novembre 2026

## Automatisés (dans le dépôt)

| Commande | Résultat |
| --- | --- |
| `npm run typecheck` | ✔ aucune erreur TypeScript (mode strict) |
| `npm run lint` | ✔ 39 fichiers : aucun secret, aucun `console.log`, aucun lien `http://`, toutes les images décrites |
| `npm test` | ✔ 18 tests sur 18 |
| `npm run build` | ✔ 9 pages, CSS 47 Ko, JS 9 Ko (non compressés) |

`npm test` vérifie : présence de toutes les pages et de la 404 ; un seul `h1` et aucun saut de niveau de titre ; `title` (≤ 70 car.) et `description` (50–170 car.) ; canonical, Open Graph, Twitter Card ; lien d’évitement ; libellé pour chaque champ ; JSON-LD valide ; **tous les liens internes et ancres** ; sitemap, robots, manifeste ; absence de traceur, de ressource tierce, de cookie, de secret ; règles de calcul identiques à l’app (santé du budget, niveaux, libellés, données d’exemple, saisie des montants) ; le message « envoyé » n’existe qu’après une réponse HTTP positive.

## Navigateur (Chromium, Playwright) — 22 contrôles, tous réussis

- Menu mobile : ouverture, focus sur le premier lien, fermeture par Échap avec retour du focus, navigation.
- FAQ : ouverture des questions.
- Démo « santé du budget » : 2 × le budget → 40 % « Moli anlè sa… » ; 0 % → visage Finito ; retour à « En forme ».
- Simulateur : 121 € → « Ça passe : 52 % » ; 232 € → « Très juste » ; 332 € → « Ça ne passe pas » ; saisie invalide signalée.
- Clavier : « Aller au contenu » reçoit le premier focus.
- Formulaire (service simulé) : champs vides → erreurs et focus, **rien envoyé** ; refus du service → erreur, texte conservé ; panne réseau → erreur + adresse de secours ; succès **uniquement** après une réponse 200 ; contenu transmis complet.
- `prefers-reduced-motion` : tout est visible, sans animation.
- JavaScript désactivé : tout le contenu reste lisible.
- 404 : statut 404 et page personnalisée.
- Aucune erreur JavaScript dans la console, sur aucune page.

## Responsive

Captures complètes à 390 px (smartphone), 768 px (tablette), 1440 px et 1920 px : **aucun débordement horizontal** sur les 8 pages (le tableau de la page Sécurité défile dans son propre cadre sur mobile).

## Accessibilité — contrastes (WCAG 2.1)

| Couleurs | Ratio | Niveau |
| --- | --- | --- |
| Texte `#F4EFE5` / fond | 13,0 | AAA |
| Texte secondaire (72 %) / fond | 7,4 | AAA |
| Accent `#D6C5A3` / fond | 8,8 | AAA |
| Texte foncé / bouton accent | 8,8 | AAA |
| Vert texte `#4FC08D` / fond | 6,6 | AA |
| Rouge texte `#E58378` / fond | 5,6 | AA |
| Ambre `#DDAA4E` / fond | 7,1 | AAA |

Le vert de l’app (`#35A875`) n’atteint que 3,1 sur les cartes : il est gardé pour les jauges et les grands chiffres, et une variante plus claire est utilisée pour le texte.

## Non testé ici

- Envoi réel d’un message (nécessite ton adresse Formspree) : à faire une fois `FORM_ENDPOINT` renseigné.
- Safari / iOS et Firefox réels : le site n’utilise que des fonctions standard, avec repli quand une fonction manque (transitions de pages, animation des réponses de la FAQ).
- Score Lighthouse : à mesurer après la mise en ligne (pages statiques, 9 Ko de JS, polices locales : le site part sur de très bonnes bases).
