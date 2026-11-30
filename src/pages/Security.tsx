import { Icon, type IconName } from '../components/Icon';
import { MoreLink, PageHero, SectionHead } from '../components/Layout';
import { ToFill } from '../components/ToFill';
import { config, href } from '../config';

const soon = config.bankSync === 'soon';

const DATA_ROWS: { data: string; where: string; sent: string }[] = [
  { data: 'Solde, jour de paie, réglages', where: 'Ton téléphone', sent: 'Non' },
  { data: 'Dépenses (montant, catégorie, note, date, heure)', where: 'Ton téléphone', sent: 'Non' },
  { data: 'Charges fixes et revenus', where: 'Ton téléphone', sent: 'Non' },
  { data: 'Profils (nom, couleur) et historique', where: 'Ton téléphone', sent: 'Non' },
  {
    data: 'Comptes et opérations bancaires (si banque connectée)',
    where: 'Ton téléphone',
    sent: 'Reçus depuis Powens via le serveur FINITO, sans y être conservés',
  },
  {
    data: 'Clé d’accès Powens et identifiant Powens (si banque connectée)',
    where: 'Serveur FINITO (Supabase)',
    sent: 'Échangés uniquement avec Powens',
  },
  {
    data: 'Code secret du lien bancaire (si banque connectée)',
    where: 'Coffre sécurisé du téléphone ; le serveur n’en garde qu’une empreinte',
    sent: 'Envoyé au serveur à chaque synchronisation, pour prouver que la demande vient bien de ton téléphone',
  },
];

export function Security() {
  return (
    <>
      <PageHero
        eyebrow="Confidentialité et sécurité"
        title="Ce que FINITO fait de tes données. Exactement."
        lead="Pas de promesses floues : voici, donnée par donnée, ce qui est enregistré, où, et ce qui peut sortir de ton téléphone."
      />

      <section className="section section--tight" aria-labelledby="essentiel">
        <div className="container">
          <SectionHead id="essentiel" title="L’essentiel" />
          <div className="privacy-grid">
            {(
              [
                ['phone', 'Sur ton téléphone', 'Tout ce que tu saisis est enregistré dans l’espace de stockage de l’application, sur ton appareil.'],
                ['user', 'Pas de compte', 'FINITO ne te demande ni nom, ni adresse e-mail, ni mot de passe.'],
                ['cloudOff', 'Rien n’est envoyé', 'Sans banque connectée, l’app ne transmet aucune donnée sur Internet.'],
                ['eyeOff', 'Aucun pistage', 'Pas de publicité, pas de mesure d’audience, aucune donnée vendue ou partagée.'],
              ] as [IconName, string, string][]
            ).map(([icon, title, text], i) => (
              <article key={title} className="privacy-point reveal" style={{ ['--d' as string]: `${i * 80}ms` }}>
                <span className="privacy-point__icon">
                  <Icon name={icon} size={22} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="donnees">
        <div className="container container--narrow prose">
          <h2 id="donnees">Quelles données sont utilisées et où elles se trouvent</h2>
          <p>
            FINITO n’utilise que ce dont il a besoin pour calculer ton budget. Le tableau ci-dessous décrit le fonctionnement de
            l’application tel qu’il est programmé.
          </p>
          <div className="table-wrap reveal" role="region" aria-label="Tableau des données utilisées" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Donnée</th>
                  <th scope="col">Où elle est enregistrée</th>
                  <th scope="col">Transmise hors du téléphone ?</th>
                </tr>
              </thead>
              <tbody>
                {DATA_ROWS.map((row) => (
                  <tr key={row.data}>
                    <th scope="row">{row.data}</th>
                    <td>{row.where}</td>
                    <td>{row.sent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Selon les réglages de ton téléphone, ses sauvegardes (iCloud ou Google) peuvent inclure les données des applications,
            dont celles de FINITO. Ces sauvegardes sont gérées par Apple ou Google, pas par FINITO.
          </p>

          <h2 id="tiers">Les services tiers</h2>
          <p>
            Sans banque connectée, aucun service tiers ne reçoit tes données. La connexion bancaire
            {soon ? ' (pas encore ouverte au public)' : ''} est facultative et fait intervenir deux prestataires :
          </p>
          <ul>
            <li>
              <strong>Powens</strong> (Powens SAS, France), établissement de paiement agréé par l’Autorité de contrôle prudentiel
              et de résolution (ACPR) pour accéder aux comptes avec ton accord, dans le cadre de la directive européenne sur les
              services de paiement (DSP2). Tu te connectes à ta banque dans une fenêtre Powens : FINITO ne voit ni ne conserve jamais
              tes identifiants bancaires.
            </li>
            <li>
              <strong>Supabase</strong>, qui héberge le petit serveur FINITO faisant le lien entre Powens et l’app. Ce serveur garde
              uniquement la clé d’accès Powens de ton lien bancaire, ton identifiant chez Powens, l’empreinte du code secret du lien
              et les dates de création et de dernière synchronisation. Tes comptes et tes opérations passent par lui pour arriver sur
              ton téléphone, sans y être enregistrés. Région d’hébergement : <ToFill label="région du projet Supabase" />.
            </li>
          </ul>

          <h2 id="protection">Comment les données sont protégées</h2>
          <ul>
            <li>Les échanges entre l’app, le serveur FINITO et Powens passent par des connexions chiffrées (HTTPS).</li>
            <li>
              La clé secrète de FINITO chez Powens n’existe que côté serveur. Elle n’est jamais intégrée à l’application.
            </li>
            <li>
              Le code secret de ton lien bancaire est rangé dans le coffre sécurisé du téléphone (trousseau iOS ou Keystore Android).
              Le serveur n’en garde qu’une empreinte, qui ne permet pas de le retrouver.
            </li>
            <li>La table du serveur n’est accessible qu’aux fonctions du serveur : aucune lecture directe n’est possible depuis l’extérieur.</li>
            <li>
              Les données enregistrées dans l’app bénéficient des protections de ton téléphone (code de verrouillage, isolement des
              applications). FINITO n’y ajoute pas de chiffrement propre : protège ton téléphone par un code.
            </li>
          </ul>

          <h2 id="conservation">Combien de temps elles sont gardées</h2>
          <ul>
            <li>Données de l’app : sur ton téléphone, jusqu’à ce que tu les effaces ou que tu supprimes l’application.</li>
            <li>
              Lien bancaire sur le serveur : jusqu’à ce que tu déconnectes ta banque, supprimes le profil concerné ou effaces toutes
              tes données. L’accès chez Powens est alors supprimé lui aussi.
            </li>
            <li>
              Messages envoyés via le formulaire de contact du site : le temps de traiter ta demande, puis 12 mois au plus (voir la
              politique de confidentialité).
            </li>
          </ul>

          <h2 id="supprimer">Supprimer tes données</h2>
          <ol>
            <li>
              <strong>Tout effacer :</strong> dans l’app, Réglages, puis « Effacer toutes mes données ».
            </li>
            <li>
              <strong>Un seul profil :</strong> touche ta puce de profil en haut de l’écran Aujourd’hui, puis le crayon, puis
              « Supprimer ce profil ».
            </li>
            <li>
              <strong>Ta banque :</strong> Réglages, Ma banque, « Déconnecter ma banque ». L’accès chez Powens et sur le serveur est
              supprimé ; ton historique reste dans l’app.
            </li>
            <li>
              <strong>Supprimer l’application</strong> efface aussi toutes ses données de ton téléphone.
            </li>
          </ol>
          <p>
            Il n’y a pas de compte FINITO à supprimer. Pense à déconnecter ta banque avant de supprimer l’app : comme le serveur ne
            connaît pas ton identité, il ne peut pas savoir quel lien bancaire t’appartient. Les liens qui ne sont plus utilisés
            sont supprimés automatiquement après <ToFill label="durée de suppression automatique des liens bancaires inactifs" />.
          </p>

          <h2 id="droits">Tes droits</h2>
          <p>
            Tu disposes des droits d’accès, de rectification, d’effacement, de limitation, d’opposition et, le cas échéant, de
            portabilité sur tes données personnelles. Comme presque tout est sur ton téléphone, tu les exerces d’abord directement
            dans l’app. Pour le reste, contacte-nous. Tu peux aussi adresser une réclamation à la CNIL (cnil.fr).
          </p>
          <p>
            Le détail juridique (responsable du traitement, bases légales, sous-traitants, transferts) figure dans la{' '}
            <a href={href('/politique-de-confidentialite/')}>politique de confidentialité</a>.
          </p>

          <h2 id="contacter">Contacter l’éditeur</h2>
          <p>
            Pour toute question sur tes données :{' '}
            {config.privacyEmail ? <a href={`mailto:${config.privacyEmail}`}>{config.privacyEmail}</a> : <ToFill label="adresse e-mail de contact (CONTACT_EMAIL)" />}, ou
            le <a href={href('/contact/')}>formulaire de contact</a> (catégorie « Confidentialité et données personnelles »).
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container center-row">
          <MoreLink to="/politique-de-confidentialite/">Lire la politique de confidentialité</MoreLink>
        </div>
      </section>
    </>
  );
}
