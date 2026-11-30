# Audit de l’application FINITO (finito-v2)

Réalisé le 30 novembre 2026 sur le code de `Desktop/finito-app/finito-v2`. Le site ne présente que ce qui est dans ce code.

## Technique

| Élément | Constat |
| --- | --- |
| Plateforme | Expo SDK 58, React Native 0.88, Expo Router, TypeScript |
| Identifiants | `cash.finito.app` (iOS et Android), lien profond `finito://` |
| Appareils | iPhone et Android ; `supportsTablet: false` (pas de version tablette) |
| Stockage | AsyncStorage, clé `finito:v2:state`, **sur le téléphone uniquement** |
| Compte utilisateur | Aucun (pas d’authentification) |
| Abonnement / achats | Aucun dans le code actuel (RevenueCat prévu dans l’ancien cahier des charges, absent de v2) |
| Publicité, analytics, pistage | Aucun paquet ni appel |
| Services externes | Uniquement pour la connexion bancaire facultative : Powens (agrégation DSP2) + 4 fonctions Supabase |
| Secret du lien bancaire | `expo-secure-store` (trousseau iOS / Keystore Android) |
| Serveur | Table `bank_links` : `secret_hash` (SHA-256), `powens_token`, `powens_user_id`, `created_at`, `last_sync_at` ; RLS activée, accès réservé au rôle `service_role` |
| Données bancaires | Comptes et opérations relayés par `powens-sync` vers l’app, non stockés côté serveur |
| Clé secrète Powens | Secrets Supabase uniquement, jamais dans l’app |

## Fonctionnalités réellement présentes

- Écran **Aujourd’hui** : budget du jour (anneau « liquide »), prévu / dépensé / économisé depuis la paie, ligne « Dès demain », santé du budget (visage + %), « D’ici la paie », 3 prochaines charges, dernières dépenses, salutation selon l’heure, parallaxe au mouvement du téléphone.
- **Comment c’est calculé ?** (détail avec les vrais chiffres) et **manuel d’utilisation** intégré.
- **Ajout rapide** (+) : dépense ou revenu ponctuel, 6 catégories (Courses, Transport, Loisirs, Santé, Shopping, Autres), aperçu « il te restera » / « dès demain », options date d’hier et note, **anti-doublon** avec les charges.
- Onglet **Mois** : calendrier (dépense, prélevé, programmé, revenu), échéances à 30 jours, **historique** avec recherche et filtres, **charges fixes** (hebdo, mensuel, trimestriel, annuel ; 6 catégories), **revenus** réguliers (date réelle mois par mois) et ponctuels, correction des montants reçus.
- Onglet **Simuler** : jusqu’à 5 achats, verdicts à 50 / 25 / 0 %.
- **Profils** : 3 au plus, données séparées, rattrapage des opérations manquées.
- **Connexion bancaire** Powens : solde + opérations « à venir », choix des comptes, rapprochement sans doublon, synchro à l’ouverture / retour au premier plan / tirer pour actualiser, déconnexion.
- **Réglages** : solde, jour de paie, banque, manuel, confidentialité, « Effacer toutes mes données ».
- Santé du budget : 5 états — En forme (≥ 80 %), Dans le bon (50–79 %), Moli anlè sa… (25–49 %), Critique (1–24 %), Finito (0 %).

## Non présent (et donc non promis par le site)

Synchronisation entre appareils, compte, export des données, version tablette ou web, notifications, widgets, conseils financiers, abonnement.

## Identité visuelle reprise

`src/theme/index.ts` : fond `#182B24`, cartes `#294438`, accent `#D6C5A3`, texte `#F4EFE5`, positif `#35A875`, attention `#DDAA4E`, négatif `#D9675B` ; rayons 32 / 28 / 22 ; police Nunito (400 à 800) ; logo `finito-logo.png`.

## Points à surveiller dans l’app (hors site)

- Le texte de l’écran Confidentialité de l’app dit « agréé par la Banque de France » : l’agrément de Powens est délivré par l’**ACPR** (adossée à la Banque de France). Le site utilise la formulation exacte.
- Les liens bancaires orphelins (app supprimée sans déconnexion) restent sur le serveur : prévoir une purge automatique des liens inactifs (`last_sync_at`).
- Pas d’export des données : à envisager pour le droit à la portabilité.
