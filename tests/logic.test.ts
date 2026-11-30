/** Règles reprises de l'app : elles doivent donner les mêmes résultats que finito-v2/src/engine. */
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { healthLabel, levelFor, todayHealth } from '../src/client/demos';
import { formatEUR, parseAmount } from '../src/client/money';
import { sample } from '../src/lib/format';

test('santé « Aujourd’hui » : −60 points par budget du jour dépassé (règle 9 de l’app)', () => {
  assert.equal(todayHealth(3800, 3800), 100);
  assert.equal(todayHealth(0, 3800), 100);
  assert.equal(todayHealth(5700, 3800), 70); // 1,5 ×
  assert.equal(todayHealth(7600, 3800), 40); // 2 ×
  assert.equal(todayHealth(9500, 3800), 10); // 2,5 ×
  assert.equal(todayHealth(12000, 3800), 0); // au-delà
});

test('niveaux et libellés de santé identiques à l’app', () => {
  assert.equal(levelFor(50), 'good');
  assert.equal(levelFor(49), 'warning');
  assert.equal(levelFor(25), 'warning');
  assert.equal(levelFor(24), 'danger');
  assert.equal(healthLabel(100), 'En forme');
  assert.equal(healthLabel(79), 'Dans le bon');
  assert.equal(healthLabel(40), 'Moli anlè sa…');
  assert.equal(healthLabel(10), 'Critique');
  assert.equal(healthLabel(0), 'Finito');
});

test('données d’exemple cohérentes avec les règles de calcul', () => {
  assert.equal(sample.availableMorningCents, sample.startOfDayCents - sample.upcomingChargesCents);
  assert.equal(sample.dailyBudgetCents, Math.floor(sample.availableMorningCents / sample.daysLeft));
  assert.equal(sample.remainingTodayCents, sample.dailyBudgetCents - sample.spentTodayCents);
  assert.equal(sample.tomorrowDailyCents, Math.floor((sample.availableMorningCents - sample.spentTodayCents) / (sample.daysLeft - 1)));
});

test('saisie des montants', () => {
  assert.equal(parseAmount(''), 0);
  assert.equal(parseAmount('12'), 1200);
  assert.equal(parseAmount('12,5'), 1250);
  assert.equal(parseAmount('12.50 €'), 1250);
  assert.equal(parseAmount('1 250,00'), 125000);
  assert.equal(parseAmount('abc'), null);
  assert.equal(parseAmount('12,345'), null);
  assert.equal(parseAmount('-5'), null);
});

test('format des montants', () => {
  assert.match(formatEUR(2450), /^24,50\s€$/);
  assert.match(formatEUR(-900), /^−9,00\s€$/);
});
