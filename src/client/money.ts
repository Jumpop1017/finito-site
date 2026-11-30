const euros = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });

/** « 24,50 € », « −9,00 € ». */
export function formatEUR(cents: number): string {
  const text = euros.format(Math.abs(cents) / 100);
  return cents < 0 ? `−${text}` : text;
}

/**
 * Montant saisi → centimes. Accepte « 12 », « 12,5 », « 12.50 », « 1 250,00 ».
 * Retourne null si la saisie n'est pas un montant valide, 0 si elle est vide.
 */
export function parseAmount(text: string): number | null {
  const clean = text.replace(/[\s  €]/g, '').replace(',', '.');
  if (clean === '') return 0;
  if (!/^\d{1,7}(\.\d{0,2})?$/.test(clean)) return null;
  return Math.round(Number(clean) * 100);
}
