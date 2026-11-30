/** Montants au format français, comme dans l'app : « 24,50 € ». */
export function formatEUR(cents: number, options: { signed?: boolean } = {}): string {
  const text = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(Math.abs(cents) / 100);
  if (cents < 0) return `−${text}`;
  if (options.signed && cents > 0) return `+${text}`;
  return text;
}

/**
 * Données d'exemple de l'app (« Voir avec des données d'exemple ») :
 * dimanche 29 novembre, paie le vendredi 5 décembre, 7 jours à répartir.
 * Les chiffres suivent les règles de calcul de l'app (src/engine/ de finito-v2).
 */
export const sample = {
  todayLabel: 'dimanche 29 novembre',
  payLabel: 'ven. 5 déc.',
  balanceCents: 32000 - 1350,
  startOfDayCents: 32000,
  upcomingChargesCents: 5400,
  availableMorningCents: 26600,
  daysLeft: 7,
  dailyBudgetCents: 3800,
  spentTodayCents: 1350,
  remainingTodayCents: 2450,
  tomorrowDailyCents: Math.floor((26600 - 1350) / 6),
  availableUntilPayCents: 26600 - 1350,
  savedCents: 3140,
  healthPercent: 86,
} as const;
