import { LegalDoc, type LegalSection } from '../components/LegalDoc';
import { ToFill, Value } from '../components/ToFill';
import { config, href } from '../config';

const L = config.legal;

const sections: LegalSection[] = [
  {
    id: 'objet',
    title: 'Objet',
    body: (
      <p>
        Les présentes conditions générales d’utilisation (« CGU ») encadrent l’utilisation de l’application mobile FINITO
        (« l’Application ») éditée par <Value value={L.publisherName} label="nom de l’éditeur (personne ou société)" /> (« l’Éditeur »).
        Elles s’appliquent dès le premier lancement de l’Application.
      </p>
    ),
  },
  {
    id: 'definitions',
    title: 'Définitions',
    body: (
      <ul>
        <li>
          <strong>Utilisateur</strong> : toute personne physique qui utilise l’Application pour un usage personnel.
        </li>
        <li>
          <strong>Profil</strong> : un budget distinct dans l’Application (trois au plus), avec ses propres données.
        </li>
        <li>
          <strong>Budget du jour</strong> : montant indicatif calculé par l’Application à partir des informations saisies par
          l’Utilisateur, correspondant à la somme qu’il peut dépenser dans la journée jusqu’à sa prochaine paie.
        </li>
        <li>
          <strong>Connexion bancaire</strong> : fonction facultative permettant de récupérer le solde et les opérations des comptes
          de l’Utilisateur par l’intermédiaire de Powens.
        </li>
      </ul>
    ),
  },
  {
    id: 'acces',
    title: 'Conditions d’accès',
    body: (
      <>
        <p>
          L’Application est destinée aux smartphones iPhone et Android, téléchargeable depuis l’App Store et Google Play. Elle ne
          nécessite pas de création de compte. L’Utilisateur doit être majeur ou, à défaut, utiliser l’Application avec l’accord
          de son représentant légal. La connexion bancaire est réservée aux Utilisateurs titulaires des comptes concernés.
        </p>
        <p>
          Conditions financières : {config.pricing ?? <ToFill label="prix de l’Application ou mention de gratuité" />}
        </p>
      </>
    ),
  },
  {
    id: 'utilisation',
    title: 'Utilisation de l’Application',
    body: (
      <p>
        L’Utilisateur saisit son solde, sa date de paie, ses dépenses, ses charges fixes et ses revenus. L’Application en déduit un
        budget du jour, une note de santé du budget, un historique et un calendrier. L’exactitude des résultats dépend directement
        de l’exactitude et de l’exhaustivité des informations saisies.
      </p>
    ),
  },
  {
    id: 'profils',
    title: 'Gestion des profils',
    body: (
      <p>
        L’Utilisateur peut créer jusqu’à trois profils, les renommer, en changer la couleur et les supprimer. Chaque profil dispose
        de ses propres données. La suppression d’un profil est définitive et entraîne, le cas échéant, la suppression de sa
        connexion bancaire.
      </p>
    ),
  },
  {
    id: 'fonctionnalites',
    title: 'Fonctionnalités',
    body: (
      <>
        <p>
          L’Application propose notamment : le budget du jour et son ajustement automatique, la santé du budget, l’ajout de
          dépenses, la gestion des charges fixes et des revenus, un calendrier et un historique, la simulation d’achats, la gestion
          de plusieurs profils et, de manière facultative, la connexion bancaire. Leur description à jour figure sur la page{' '}
          <a href={href('/fonctionnalites/')}>Fonctionnalités</a>.
        </p>
        <p>
          <strong>
            FINITO est un outil d’aide à la gestion d’un budget personnel. Ce n’est ni un établissement bancaire, ni un service de
            paiement, ni un service de conseil financier, en investissement ou en crédit.
          </strong>{' '}
          Les montants affichés sont indicatifs et ne constituent pas une recommandation personnalisée. L’Application ne permet
          aucun paiement ni virement.
        </p>
        <p>
          La connexion bancaire est fournie par Powens SAS, établissement de paiement agréé, selon ses propres conditions, que
          l’Utilisateur accepte lors de la connexion. L’Éditeur ne reçoit jamais les identifiants bancaires de l’Utilisateur.
        </p>
      </>
    ),
  },
  {
    id: 'responsabilites-utilisateur',
    title: 'Responsabilités de l’Utilisateur',
    body: (
      <ul>
        <li>saisir des informations exactes et les tenir à jour ;</li>
        <li>protéger l’accès à son téléphone (code de verrouillage), sur lequel sont enregistrées ses données ;</li>
        <li>vérifier ses opérations et son solde auprès de sa banque, qui seule fait foi ;</li>
        <li>ne pas tenter de contourner, perturber ou détourner le fonctionnement de l’Application ou de son serveur ;</li>
        <li>rester seul responsable de ses décisions financières.</li>
      </ul>
    ),
  },
  {
    id: 'responsabilites-editeur',
    title: 'Responsabilités de l’Éditeur',
    body: (
      <p>
        L’Éditeur met en œuvre les moyens raisonnables pour fournir une Application fonctionnelle, dont les règles de calcul sont
        décrites dans l’Application (« Comment c’est calculé ? » et manuel d’utilisation). Il s’agit d’une obligation de moyens.
      </p>
    ),
  },
  {
    id: 'disponibilite',
    title: 'Disponibilité du service',
    body: (
      <p>
        L’essentiel de l’Application fonctionne sans connexion Internet. La connexion bancaire dépend de la disponibilité de
        Powens, des banques et du serveur de l’Éditeur ; elle peut être temporairement interrompue sans que l’Éditeur puisse le
        garantir.
      </p>
    ),
  },
  {
    id: 'maintenance',
    title: 'Maintenance et mises à jour',
    body: (
      <p>
        L’Éditeur peut faire évoluer l’Application, corriger des erreurs ou interrompre une fonctionnalité, notamment pour des
        raisons de sécurité ou de conformité. Les mises à jour sont distribuées par l’App Store et Google Play.
      </p>
    ),
  },
  {
    id: 'propriete',
    title: 'Propriété intellectuelle',
    body: (
      <p>
        L’Application, sa marque, son nom, son logo, ses textes, ses visuels et son code sont la propriété de l’Éditeur ou font
        l’objet d’une licence. L’Utilisateur dispose d’un droit d’utilisation personnel, non exclusif et non cessible, limité à
        l’usage de l’Application. Toute reproduction ou exploitation non autorisée est interdite. Les données saisies par
        l’Utilisateur lui appartiennent.
      </p>
    ),
  },
  {
    id: 'donnees',
    title: 'Protection des données',
    body: (
      <p>
        Le traitement des données personnelles est décrit dans la{' '}
        <a href={href('/politique-de-confidentialite/')}>politique de confidentialité</a>. En résumé : les données de
        l’Application restent sur le téléphone de l’Utilisateur, sans compte, sans publicité ni pistage.
      </p>
    ),
  },
  {
    id: 'resiliation',
    title: 'Suspension et résiliation',
    body: (
      <p>
        L’Utilisateur peut cesser d’utiliser l’Application à tout moment, effacer ses données (Réglages, « Effacer toutes mes
        données ») et la supprimer de son téléphone. L’Éditeur peut suspendre l’accès à la connexion bancaire d’un lien utilisé de
        manière abusive ou frauduleuse, ou en cas de risque pour la sécurité du service.
      </p>
    ),
  },
  {
    id: 'limitation',
    title: 'Limitation de responsabilité',
    body: (
      <>
        <p>
          Les montants calculés par l’Application sont indicatifs et dépendent des informations saisies par l’Utilisateur ou
          transmises par sa banque. L’Éditeur ne saurait être tenu responsable des conséquences d’informations inexactes ou
          incomplètes, des décisions financières prises par l’Utilisateur, ni des interruptions imputables à Powens, aux banques
          ou aux magasins d’applications.
        </p>
        <p>
          Ces limitations ne s’appliquent pas en cas de faute lourde ou intentionnelle de l’Éditeur, ni aux dommages corporels, et
          ne privent pas l’Utilisateur consommateur des droits que lui reconnaît la loi, notamment la garantie légale de conformité
          des contenus et services numériques (articles L. 224-25-12 et suivants du Code de la consommation).
        </p>
      </>
    ),
  },
  {
    id: 'modification',
    title: 'Modification des conditions',
    body: (
      <p>
        L’Éditeur peut modifier les présentes CGU. La version applicable est celle publiée sur{' '}
        {config.siteUrl.replace(/^https?:\/\//, '')}/cgu, avec sa date de mise à jour. En cas de modification importante,
        l’Utilisateur en est informé et peut cesser d’utiliser l’Application s’il ne l’accepte pas.
      </p>
    ),
  },
  {
    id: 'droit',
    title: 'Droit applicable',
    body: <p>Les présentes CGU sont soumises au droit français.</p>,
  },
  {
    id: 'litiges',
    title: 'Règlement des litiges',
    body: (
      <>
        <p>
          En cas de difficulté, l’Utilisateur est invité à contacter d’abord l’Éditeur via la <a href={href('/contact/')}>page Contact</a>{' '}
          afin de rechercher une solution amiable.
        </p>
        <p>
          Conformément aux articles L. 612-1 et suivants du Code de la consommation, l’Utilisateur consommateur peut recourir
          gratuitement au médiateur de la consommation :{' '}
          {L.mediatorName ? (
            L.mediatorUrl ? (
              <a href={L.mediatorUrl} rel="noopener">
                {L.mediatorName}
              </a>
            ) : (
              L.mediatorName
            )
          ) : (
            <ToFill label="médiateur de la consommation (nom et site)" />
          )}
          . À défaut d’accord, les tribunaux français sont compétents, sous réserve des règles impératives de compétence au profit
          du consommateur.
        </p>
      </>
    ),
  },
];

export function Terms() {
  return <LegalDoc title="Conditions générales d’utilisation" sections={sections} />;
}
