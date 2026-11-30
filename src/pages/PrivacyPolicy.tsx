import { LegalDoc, type LegalSection } from '../components/LegalDoc';
import { ToFill, Value } from '../components/ToFill';
import { config, href } from '../config';

const L = config.legal;
const soon = config.bankSync === 'soon';

function Email() {
  return config.privacyEmail ? (
    <a href={`mailto:${config.privacyEmail}`}>{config.privacyEmail}</a>
  ) : (
    <ToFill label="adresse e-mail de contact (CONTACT_EMAIL)" />
  );
}

const sections: LegalSection[] = [
  {
    id: 'responsable',
    title: 'Identité du responsable du traitement',
    body: (
      <>
        <p>
          Le responsable des traitements décrits ici est l’éditeur de l’application et du site FINITO :{' '}
          <Value value={L.publisherName} label="nom de l’éditeur (personne ou société)" />
          {L.legalStatus ? `, ${L.legalStatus}` : null}
          {!L.legalStatus ? (
            <>
              {' '}
              (<ToFill label="statut juridique (ex. entrepreneur individuel, SAS…)" />)
            </>
          ) : null}
          .
        </p>
        <p>
          Cette politique couvre l’application mobile FINITO (iPhone et Android) et le site {config.siteUrl.replace(/^https?:\/\//, '')}.
        </p>
      </>
    ),
  },
  {
    id: 'coordonnees',
    title: 'Coordonnées',
    body: (
      <ul>
        <li>
          Adresse postale : <Value value={L.address} label="adresse postale de l’éditeur" />
        </li>
        <li>
          E-mail : <Email />
        </li>
        <li>
          Formulaire : <a href={href('/contact/')}>page Contact</a>, catégorie « Confidentialité et données personnelles »
        </li>
      </ul>
    ),
  },
  {
    id: 'donnees',
    title: 'Données personnelles traitées',
    body: (
      <>
        <h3>Dans l’application</h3>
        <p>
          L’application enregistre <strong>uniquement sur le téléphone de l’utilisateur</strong> les informations qu’il saisit : solde,
          jour et montant de paie, dépenses (montant, catégorie, note facultative, date et heure), charges fixes, revenus, profils
          (nom et couleur), réglages et historique. L’application ne demande ni nom, ni adresse e-mail, ni identifiant de connexion.
          Ces données ne sont pas transmises à l’éditeur, qui n’y a pas accès.
        </p>
        <p>
          <strong>Si l’utilisateur connecte sa banque</strong> (fonction facultative
          {soon ? ', pas encore ouverte au public' : ''}), les traitements suivants ont lieu :
        </p>
        <ul>
          <li>
            le serveur FINITO enregistre la clé d’accès délivrée par Powens pour ce lien, l’identifiant de l’utilisateur chez Powens,
            l’empreinte (SHA-256) du code secret du lien, ainsi que les dates de création et de dernière synchronisation ;
          </li>
          <li>
            les comptes (nom, type, solde, montants à venir) et les opérations bancaires (date, libellé, montant, statut « à venir »)
            transitent par le serveur pour être transmis à l’application, qui les enregistre sur le téléphone. Le serveur ne les
            conserve pas.
          </li>
        </ul>
        <p>Les identifiants de connexion bancaire sont saisis chez Powens : l’éditeur n’y a jamais accès.</p>
        <h3>Sur le site</h3>
        <ul>
          <li>
            <strong>Formulaire de contact</strong> : adresse e-mail, nom (facultatif), catégorie, objet et contenu du message.
          </li>
          <li>
            <strong>Journaux techniques de l’hébergeur</strong> : adresse IP, date et heure, page demandée, navigateur, conservés par
            l’hébergeur pour assurer la sécurité et le bon fonctionnement du service.
          </li>
        </ul>
        <p>
          Le site n’utilise ni cookie, ni outil de mesure d’audience, ni publicité, ni police ou contenu chargé depuis un service
          tiers.
        </p>
      </>
    ),
  },
  {
    id: 'finalites',
    title: 'Finalités des traitements',
    body: (
      <ul>
        <li>Calculer le budget du jour et afficher le suivi des dépenses (sur le téléphone uniquement) ;</li>
        <li>Mettre à jour automatiquement le solde et les opérations lorsque l’utilisateur a connecté sa banque ;</li>
        <li>Répondre aux demandes envoyées par le formulaire de contact ou par e-mail ;</li>
        <li>Assurer la sécurité et le bon fonctionnement du site.</li>
      </ul>
    ),
  },
  {
    id: 'bases-legales',
    title: 'Bases légales',
    body: (
      <ul>
        <li>
          Connexion bancaire : exécution du contrat (les conditions d’utilisation acceptées par l’utilisateur), à sa demande
          expresse ; l’accès aux comptes repose en outre sur le consentement donné par l’utilisateur à Powens et à sa banque,
          conformément à la DSP2.
        </li>
        <li>Réponse aux demandes de contact : intérêt légitime de l’éditeur à répondre aux personnes qui le sollicitent.</li>
        <li>Journaux techniques du site : intérêt légitime à assurer la sécurité du service.</li>
      </ul>
    ),
  },
  {
    id: 'conservation',
    title: 'Durées de conservation',
    body: (
      <ul>
        <li>Données de l’application : sur le téléphone, jusqu’à leur effacement par l’utilisateur ou la suppression de l’application.</li>
        <li>
          Lien bancaire sur le serveur : jusqu’à la déconnexion de la banque, la suppression du profil concerné ou l’effacement de
          toutes les données dans l’app ; à défaut, suppression automatique après{' '}
          <ToFill label="durée de suppression automatique des liens bancaires inactifs" /> sans synchronisation.
        </li>
        <li>Messages de contact : le temps nécessaire au traitement de la demande, puis 12 mois au plus après le dernier échange.</li>
        <li>
          Journaux techniques : selon la politique de l’hébergeur du site et de Supabase (
          <ToFill label="durée de conservation des journaux Supabase pour le plan utilisé" />
          ).
        </li>
      </ul>
    ),
  },
  {
    id: 'destinataires',
    title: 'Destinataires',
    body: (
      <p>
        Les données sont destinées à l’éditeur et à ses sous-traitants, dans la limite de ce qui est nécessaire à leurs missions.
        Elles ne sont ni vendues, ni louées, ni cédées, ni utilisées à des fins publicitaires.
      </p>
    ),
  },
  {
    id: 'sous-traitants',
    title: 'Sous-traitants et prestataires',
    body: (
      <>
        <ul>
          <li>
            <strong>Supabase</strong> (Supabase Inc.) : hébergement du serveur et de la base de données de la connexion bancaire.
            Région d’hébergement : <ToFill label="région du projet Supabase" />.
          </li>
          <li>
            <strong>Powens</strong> (Powens SAS, France — établissement de paiement agréé par l’ACPR) : accès aux informations des
            comptes bancaires. Powens agit sous sa propre responsabilité pour le service d’information sur les comptes, selon ses
            propres conditions, que l’utilisateur accepte lors de la connexion.{' '}
            <ToFill label="qualification exacte du rôle de Powens (sous-traitant ou responsable distinct) selon le contrat signé" />
          </li>
          <li>
            <strong>{config.formProvider}</strong> : réception et transmission des messages du formulaire de contact.
          </li>
          <li>
            <strong>{L.host.name}</strong> : hébergement du site.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'transferts',
    title: 'Transferts hors de l’Union européenne',
    body: (
      <>
        <p>
          Certains prestataires sont établis aux États-Unis (GitHub pour l’hébergement du site, Supabase Inc. et{' '}
          {config.formProvider} selon leurs conditions). Lorsque des données sont transférées hors de l’Union européenne, ces
          transferts sont encadrés par une décision d’adéquation (EU-U.S. Data Privacy Framework, pour les sociétés certifiées) ou
          par les clauses contractuelles types de la Commission européenne.
        </p>
        <p>
          <ToFill label="vérifier, pour chaque prestataire, la certification Data Privacy Framework ou les clauses contractuelles types" />
        </p>
      </>
    ),
  },
  {
    id: 'acces',
    title: 'Droit d’accès',
    body: (
      <p>
        Toute personne peut obtenir la confirmation que des données la concernant sont traitées et en recevoir une copie. Les
        données de l’application sont directement consultables par l’utilisateur dans l’app.
      </p>
    ),
  },
  {
    id: 'rectification',
    title: 'Droits de rectification et d’effacement',
    body: (
      <>
        <p>
          Chaque donnée saisie peut être modifiée ou supprimée dans l’application. L’effacement complet se fait dans Réglages,
          « Effacer toutes mes données » ; un profil se supprime depuis la puce de profil ; la déconnexion de la banque supprime
          le lien sur le serveur et l’accès chez Powens.
        </p>
        <p>Pour un message envoyé via le site, l’effacement peut être demandé par e-mail.</p>
      </>
    ),
  },
  {
    id: 'limitation',
    title: 'Droit à la limitation',
    body: <p>Toute personne peut demander la limitation du traitement de ses données dans les cas prévus par l’article 18 du RGPD.</p>,
  },
  {
    id: 'portabilite',
    title: 'Droit à la portabilité',
    body: (
      <p>
        Le droit à la portabilité s’applique aux données traitées par l’éditeur sur la base du contrat. L’application ne propose pas
        encore d’export ; les données étant enregistrées sur le téléphone de l’utilisateur, l’éditeur ne les détient pas.
        <ToFill label="décider si un export des données (fichier CSV ou JSON) sera ajouté à l’app" />
      </p>
    ),
  },
  {
    id: 'opposition',
    title: 'Droit d’opposition',
    body: (
      <p>
        Toute personne peut s’opposer aux traitements fondés sur l’intérêt légitime de l’éditeur, pour des raisons tenant à sa
        situation particulière. La connexion bancaire peut être arrêtée à tout moment en déconnectant la banque.
      </p>
    ),
  },
  {
    id: 'exercice',
    title: 'Modalités d’exercice des droits',
    body: (
      <p>
        Les demandes s’adressent à <Email /> ou par courrier à l’adresse indiquée plus haut. Une réponse est apportée dans un délai
        d’un mois, prolongeable de deux mois si nécessaire. Comme l’application ne repose sur aucun compte, l’éditeur ne peut
        identifier aucun utilisateur de l’app à partir de son nom ou de son e-mail.
      </p>
    ),
  },
  {
    id: 'cnil',
    title: 'Réclamation auprès de la CNIL',
    body: (
      <p>
        Toute personne peut introduire une réclamation auprès de la Commission nationale de l’informatique et des libertés (CNIL),
        3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, ou sur{' '}
        <a href="https://www.cnil.fr/fr/plaintes" rel="noopener">
          cnil.fr/fr/plaintes
        </a>
        .
      </p>
    ),
  },
  {
    id: 'securite',
    title: 'Mesures de sécurité',
    body: (
      <ul>
        <li>Communications chiffrées (HTTPS) entre l’application, le serveur et Powens ;</li>
        <li>Clé secrète Powens conservée uniquement côté serveur, jamais dans l’application ;</li>
        <li>Code secret du lien bancaire rangé dans le coffre sécurisé du téléphone, le serveur n’en gardant qu’une empreinte ;</li>
        <li>Base de données serveur protégée par des règles d’accès : seules les fonctions du serveur peuvent la lire ;</li>
        <li>Minimisation : aucune donnée bancaire conservée sur le serveur, aucun compte utilisateur.</li>
      </ul>
    ),
  },
  {
    id: 'modifications',
    title: 'Modifications de la politique',
    body: (
      <p>
        Cette politique peut évoluer, notamment avec de nouvelles fonctionnalités. La date de dernière mise à jour figure en tête
        de page. En cas de changement important, l’information sera donnée sur le site et, si nécessaire, dans l’application.
      </p>
    ),
  },
];

export function PrivacyPolicy() {
  return (
    <LegalDoc
      title="Politique de confidentialité"
      intro={
        <p>
          Version courte : l’application FINITO garde tes données sur ton téléphone, sans compte, sans publicité ni pistage. Seule
          la connexion bancaire, facultative, fait intervenir un serveur. Le détail ci-dessous. Une présentation plus accessible est
          disponible sur la page <a href={href('/securite/')}>Confidentialité et sécurité</a>.
        </p>
      }
      sections={sections}
    />
  );
}
