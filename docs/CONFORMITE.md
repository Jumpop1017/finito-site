# Conformité : ce qui est fait, ce qui reste à valider

**Important** : ces documents ont été rédigés à partir du fonctionnement réel de l’app et du site. Ils ne remplacent pas l’avis d’un juriste. Une relecture professionnelle est recommandée avant la commercialisation.

## Ce qui est en place

| Sujet | État |
| --- | --- |
| Mentions légales (LCEN art. 6) | Page complète, champs manquants signalés |
| Politique de confidentialité (RGPD art. 13) | 18 sections : responsable, données, finalités, bases légales, durées, destinataires, sous-traitants, transferts, droits, CNIL, sécurité |
| Page Confidentialité et sécurité | Tableau donnée par donnée, suppression, droits |
| CGU | 17 sections, mention « ni banque, ni service de paiement, ni conseil financier », limitation de responsabilité qui préserve les droits du consommateur |
| Cookies et traceurs | **Aucun** sur le site : pas de bannière nécessaire (CNIL, art. 82 loi Informatique et Libertés). Polices hébergées sur le site (pas de transfert d’IP vers Google Fonts) |
| Formulaire | Information au point de collecte, champ piège anti-spam, aucun faux succès |
| Suppression des données | Procédure décrite (`/securite/#supprimer`), utilisable pour Google Play |
| Accessibilité | Navigation clavier, lien d’évitement, focus visible, libellés, contrastes AA, `prefers-reduced-motion`, contenu lisible sans JavaScript |

## Points à valider (par ordre d’importance)

1. **Statut de l’éditeur** : vendre une app (même gratuite avec ambition commerciale) est une activité professionnelle → immatriculation (micro-entreprise, société…), mentions complètes, médiateur de la consommation (art. L. 612-1 Code de la consommation).
2. **Powens en production** : contrat, rôle exact (Powens agit en principe comme prestataire d’information sur les comptes sous sa propre responsabilité), mentions imposées par Powens dans l’app et la politique.
3. **Transferts hors UE** : GitHub (États-Unis), Supabase Inc. (États-Unis, données possiblement en UE selon la région choisie), Formspree (États-Unis). Vérifier la certification Data Privacy Framework ou les clauses contractuelles types de chacun, et signer leurs DPA (accords de sous-traitance).
4. **Région Supabase** : choisir une région européenne si ce n’est pas le cas, puis l’indiquer.
5. **Purge des liens bancaires inactifs** : à programmer côté serveur (durée à fixer), puis à indiquer.
6. **Journaux** : durée de conservation des logs Supabase et GitHub Pages à indiquer.
7. **Portabilité** : l’app n’a pas d’export. Les données étant sur le téléphone, l’éditeur ne les détient pas, mais un export CSV/JSON serait une bonne pratique.
8. **Mineurs** : les CGU demandent l’accord du représentant légal ; à confirmer selon l’âge minimum choisi dans les stores.
9. **Texte de l’app** : l’écran Confidentialité de l’app dit « agréé par la Banque de France » → corriger en « agréé par l’ACPR » pour rester cohérent avec le site.
10. **Marque** : vérifier la disponibilité de « FINITO » auprès de l’INPI avant d’investir dans la communication.
11. **Durée de conservation des messages de contact** (12 mois proposés) : à confirmer.

## Informations pour les stores

Voir [STORES.md](STORES.md).
