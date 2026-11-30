import { LegalDoc, type LegalSection } from '../components/LegalDoc';
import { ToFill, Value } from '../components/ToFill';
import { config } from '../config';

const L = config.legal;

const sections: LegalSection[] = [
  {
    id: 'editeur',
    title: 'Éditeur du site',
    body: (
      <ul>
        <li>
          Nom ou dénomination : <Value value={L.publisherName} label="nom de l’éditeur (personne ou société)" />
        </li>
        <li>
          Statut juridique : <Value value={L.legalStatus} label="statut juridique (ex. entrepreneur individuel, SAS…)" />
        </li>
        <li>
          Adresse : <Value value={L.address} label="adresse postale de l’éditeur" />
        </li>
        <li>
          SIRET : <Value value={L.siret} label="numéro SIRET (si activité professionnelle)" />
        </li>
        {L.vat ? <li>TVA intracommunautaire : {L.vat}</li> : null}
        <li>
          Téléphone : <Value value={L.phone} label="numéro de téléphone de l’éditeur" />
        </li>
        <li>
          E-mail :{' '}
          {config.contactEmail ? (
            <a href={`mailto:${config.contactEmail}`}>{config.contactEmail}</a>
          ) : (
            <ToFill label="adresse e-mail de contact (CONTACT_EMAIL)" />
          )}
        </li>
      </ul>
    ),
  },
  {
    id: 'directeur',
    title: 'Directeur de la publication',
    body: (
      <p>
        <Value value={L.publicationDirector} label="nom du directeur de la publication" />
      </p>
    ),
  },
  {
    id: 'hebergeur',
    title: 'Hébergeur',
    body: (
      <ul>
        <li>{L.host.name}</li>
        <li>{L.host.address}</li>
        <li>
          Téléphone : <Value value={L.host.phone} label="numéro de téléphone de l’hébergeur (obligatoire, LCEN art. 6)" />
        </li>
        <li>
          Contact :{' '}
          {/^https?:/.test(L.host.contact) ? (
            <a href={L.host.contact} rel="noopener">
              {L.host.contact.replace(/^https?:\/\//, '')}
            </a>
          ) : (
            L.host.contact
          )}
        </li>
      </ul>
    ),
  },
  {
    id: 'propriete',
    title: 'Propriété intellectuelle',
    body: (
      <>
        <p>
          La marque et le nom FINITO, le logo, les textes, les visuels, les reproductions d’écrans de l’application et la mise en
          page de ce site sont la propriété de l’éditeur. Toute reproduction, représentation ou adaptation, totale ou partielle,
          sans autorisation écrite préalable est interdite.
        </p>
        <p>
          La police Nunito est utilisée sous licence SIL Open Font License 1.1. Les marques App Store et Google Play appartiennent respectivement à Apple Inc. et Google LLC.
        </p>
      </>
    ),
  },
  {
    id: 'donnees',
    title: 'Données personnelles et cookies',
    body: (
      <p>
        Le site ne dépose aucun cookie et n’utilise aucun outil de mesure d’audience. Les traitements de données personnelles sont
        décrits dans la politique de confidentialité.
      </p>
    ),
  },
];

export function LegalNotice() {
  return <LegalDoc title="Mentions légales" sections={sections} />;
}
