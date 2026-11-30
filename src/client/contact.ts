/**
 * Formulaire de contact : validation, envoi au service configuré (FORM_ENDPOINT, compatible Formspree),
 * et affichage du résultat RÉEL de l'envoi. Aucun message de succès n'est affiché sans réponse
 * positive du service.
 */

const MESSAGES: Record<string, string> = {
  email: 'Indique une adresse e-mail valide, par exemple prenom@exemple.fr.',
  category: 'Choisis une catégorie.',
  subject: 'Indique l’objet de ton message.',
  message: 'Écris ton message (10 caractères au moins).',
};

export function validate(form: HTMLFormElement): HTMLElement | null {
  let firstInvalid: HTMLElement | null = null;
  for (const name of Object.keys(MESSAGES)) {
    const field = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;
    const error = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
    if (!field || !error) continue;
    if ('value' in field) field.value = field.value.trimStart();
    const valid = field.checkValidity() && field.value.trim() !== '';
    field.setAttribute('aria-invalid', String(!valid));
    field.closest('.field')?.classList.toggle('is-invalid', !valid);
    error.hidden = valid;
    error.textContent = valid ? '' : MESSAGES[name];
    if (!valid && !firstInvalid) firstInvalid = field;
  }
  return firstInvalid;
}

export function initContactForm() {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  if (!form) return;
  const endpoint = form.dataset.endpoint;
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const button = form.querySelector<HTMLButtonElement>('[data-submit]');
  const buttonLabel = form.querySelector<HTMLElement>('[data-submit-label]');
  if (!endpoint || !status || !button || !buttonLabel) return;

  const show = (kind: 'success' | 'error', html: string) => {
    status.hidden = false;
    status.className = `form-status form-status--${kind}`;
    status.innerHTML = html;
    status.focus?.();
  };

  // Les erreurs disparaissent dès que le champ est corrigé.
  form.addEventListener('input', (event) => {
    const field = event.target as HTMLInputElement;
    if (field.getAttribute('aria-invalid') === 'true' && field.checkValidity() && field.value.trim()) {
      field.setAttribute('aria-invalid', 'false');
      field.closest('.field')?.classList.remove('is-invalid');
      const error = form.querySelector<HTMLElement>(`[data-error-for="${field.name}"]`);
      if (error) error.hidden = true;
    }
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.hidden = true;
    const invalid = validate(form);
    if (invalid) {
      invalid.focus();
      return;
    }

    const data = new FormData(form);
    const category = String(data.get('category') ?? '');
    const subject = String(data.get('subject') ?? '').trim();
    const payload = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      category,
      subject,
      message: String(data.get('message') ?? '').trim(),
      _subject: `[FINITO] ${category} — ${subject}`,
      _replyto: String(data.get('email') ?? '').trim(),
      _gotcha: String(data.get('_gotcha') ?? ''),
    };

    button.disabled = true;
    form.setAttribute('aria-busy', 'true');
    buttonLabel.textContent = 'Envoi en cours…';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      let body: { errors?: { message?: string }[]; error?: string } = {};
      try {
        body = await response.json();
      } catch {
        // Réponse sans JSON : seul le code HTTP compte.
      }
      if (!response.ok) {
        const detail = body.errors?.map((e) => e.message).filter(Boolean).join(' ') || body.error || `code ${response.status}`;
        throw new Error(detail);
      }
      form.reset();
      show(
        'success',
        '<strong>Message envoyé.</strong> Merci ! Nous te répondrons à l’adresse indiquée.',
      );
    } catch (error) {
      const detail = error instanceof Error && error.message ? ` (${escapeHtml(error.message)})` : '';
      show(
        'error',
        `<strong>Le message n’a pas pu être envoyé${detail}.</strong> Ton texte est toujours dans le formulaire : réessaie dans un instant${
          form.dataset.fallbackEmail ? `, ou écris-nous à <a href="mailto:${form.dataset.fallbackEmail}">${form.dataset.fallbackEmail}</a>` : ''
        }.`,
      );
    } finally {
      button.disabled = false;
      form.removeAttribute('aria-busy');
      buttonLabel.textContent = 'Envoyer le message';
    }
  });
}

function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);
}
