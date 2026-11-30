import { Icon } from '../components/Icon';
import { PageHero } from '../components/Layout';
import { ToFill } from '../components/ToFill';
import { config, href } from '../config';

export const CONTACT_CATEGORIES = [
  'Question sur l’application',
  'Assistance technique',
  'Signaler un problème',
  'Confidentialité et données personnelles',
  'Presse ou partenariat',
  'Autre',
] as const;

export function Contact() {
  const ready = Boolean(config.formEndpoint);
  return (
    <>
      <PageHero
        eyebrow="Contact et assistance"
        title="Une question ? Écris-nous."
        lead="Assistance, suggestion, question sur tes données : chaque message est lu par l’équipe FINITO."
      />
      <section className="section section--tight" aria-label="Formulaire et coordonnées">
        <div className="container contact">
          <form
            className="contact__form app-card reveal"
            method="post"
            action={config.formEndpoint ?? undefined}
            data-contact-form
            data-endpoint={config.formEndpoint ?? ''}
            data-fallback-email={config.contactEmail ?? undefined}
            noValidate
            aria-describedby="form-notice"
          >
            {!ready ? (
              <p className="form-alert form-alert--warn" role="note">
                <Icon name="info" size={18} />
                <span>
                  Le formulaire n’est pas encore activé
                  {config.contactEmail ? (
                    <>
                      {' '}
                      : écris-nous directement à <a href={`mailto:${config.contactEmail}`}>{config.contactEmail}</a>.
                    </>
                  ) : (
                    <>
                      . <ToFill label="point d’envoi du formulaire (FORM_ENDPOINT)" />
                    </>
                  )}
                </span>
              </p>
            ) : null}
            <fieldset disabled={!ready}>
              <legend className="sr-only">Ton message</legend>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="c-name">
                    Nom <span className="field__opt">(facultatif)</span>
                  </label>
                  <input id="c-name" name="name" type="text" autoComplete="name" maxLength={80} />
                </div>
                <div className="field">
                  <label htmlFor="c-email">
                    E-mail <span className="field__req" aria-hidden="true">*</span>
                  </label>
                  <input id="c-email" name="email" type="email" autoComplete="email" required maxLength={120} aria-describedby="c-email-err" />
                  <p className="field__error" id="c-email-err" data-error-for="email" hidden />
                </div>
              </div>
              <div className="field">
                <label htmlFor="c-category">
                  Catégorie <span className="field__req" aria-hidden="true">*</span>
                </label>
                <span className="select">
                  <select id="c-category" name="category" required defaultValue="" aria-describedby="c-category-err">
                    <option value="" disabled>
                      Choisis une catégorie
                    </option>
                    {CONTACT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <Icon name="chevronDown" size={18} />
                </span>
                <p className="field__error" id="c-category-err" data-error-for="category" hidden />
              </div>
              <div className="field">
                <label htmlFor="c-subject">
                  Objet <span className="field__req" aria-hidden="true">*</span>
                </label>
                <input id="c-subject" name="subject" type="text" required maxLength={120} aria-describedby="c-subject-err" />
                <p className="field__error" id="c-subject-err" data-error-for="subject" hidden />
              </div>
              <div className="field">
                <label htmlFor="c-message">
                  Message <span className="field__req" aria-hidden="true">*</span>
                </label>
                <textarea id="c-message" name="message" rows={7} required minLength={10} maxLength={5000} aria-describedby="c-message-err c-message-hint" />
                <p className="field__hint" id="c-message-hint">
                  Ne mets jamais de code, de mot de passe ou de numéro de compte bancaire dans ton message.
                </p>
                <p className="field__error" id="c-message-err" data-error-for="message" hidden />
              </div>
              {/* Piège à robots : invisible pour les personnes, ignoré par les lecteurs d'écran. */}
              <div className="hp" aria-hidden="true">
                <label htmlFor="c-website">Ne pas remplir</label>
                <input id="c-website" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <p className="field__legend">
                <span aria-hidden="true">*</span> Champs obligatoires
              </p>
              <button className="btn btn--primary btn--block" type="submit" data-submit>
                <span data-submit-label>Envoyer le message</span>
                <Icon name="send" size={18} />
              </button>
            </fieldset>
            <div className="form-status" role="status" aria-live="polite" tabIndex={-1} data-form-status hidden />
            <p className="form-notice" id="form-notice">
              Tes informations servent uniquement à répondre à ta demande. Elles sont transmises par notre prestataire{' '}
              {config.formProvider} et conservées 12 mois au plus après le dernier échange.{' '}
              <a href={href('/politique-de-confidentialite/')}>En savoir plus</a>.
            </p>
          </form>

          <aside className="contact__aside">
            <div className="contact__card reveal" style={{ ['--d' as string]: '80ms' }}>
              <span className="privacy-point__icon">
                <Icon name="mail" size={22} />
              </span>
              <h2>Par e-mail</h2>
              <p>
                {config.contactEmail ? (
                  <a href={`mailto:${config.contactEmail}`}>{config.contactEmail}</a>
                ) : (
                  <ToFill label="adresse e-mail de contact (CONTACT_EMAIL)" />
                )}
              </p>
              <p className="muted">Assistance, données personnelles, presse : une seule adresse.</p>
            </div>
            <div className="contact__card reveal" style={{ ['--d' as string]: '160ms' }}>
              <span className="privacy-point__icon">
                <Icon name="book" size={22} />
              </span>
              <h2>Besoin d’aide tout de suite ?</h2>
              <p className="muted">
                Le manuel d’utilisation est intégré à l’app : Réglages, puis « Manuel d’utilisation ». Les réponses les plus
                fréquentes sont aussi dans la <a href={href('/faq/')}>FAQ</a>.
              </p>
            </div>
            <div className="contact__card reveal" style={{ ['--d' as string]: '240ms' }}>
              <span className="privacy-point__icon">
                <Icon name="shield" size={22} />
              </span>
              <h2>Tes données</h2>
              <p className="muted">
                Pour exercer tes droits, choisis la catégorie « Confidentialité et données personnelles ». Tout ce qu’il faut savoir
                est sur la page <a href={href('/securite/')}>Confidentialité et sécurité</a>.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
