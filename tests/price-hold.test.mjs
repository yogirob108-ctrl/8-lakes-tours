import test from 'node:test';
import assert from 'node:assert/strict';
import { isPriceHoldActive, PRICE_HOLD_ENABLED } from '../lib/price-hold.mjs';

test('the price hold is switched off, so no 1 January price rise is announced', () => {
  assert.equal(PRICE_HOLD_ENABLED, false);
  assert.equal(isPriceHoldActive(new Date('2026-12-20T12:00:00Z')), false);
  assert.equal(isPriceHoldActive(new Date('2027-01-01T00:00:00-10:00')), false);
});

test('founding-rate copy names the held price, the deadline and the 1 January price', async () => {
  const { foundingRateLine, foundingRateShortLine } = await import('../lib/price-hold.mjs');
  assert.equal(foundingRateLine(1999), '2027 founding rate: $1,999 per person until 31 December. From 1 January, the price is $2,199.');
  assert.equal(foundingRateShortLine(), 'Founding rate — rises to $2,199 on 1 January.');
});

test('the announced price rise does not touch checkout amounts', async () => {
  const pricing = await import('../lib/group-pricing.mjs');
  assert.equal(pricing.BASE_PRICE_USD, 1999);
  assert.equal(pricing.BASE_ONLINE_PAYMENT_USD, 999);
  assert.equal(pricing.BASE_LOCAL_FAMILY_PAYMENT_USD, 1000);
});

// Review guard for the 16 Dec 2026 switch-off (PR #88): turning the dated
// price-hold copy off must not move what Stripe charges. These are the online
// deposit amounts per guest for each group tier.
test('switching the price hold off leaves checkout amounts unchanged', async () => {
  const { getGroupPricing, BASE_PRICE_USD } = await import('../lib/group-pricing.mjs');
  assert.equal(BASE_PRICE_USD, 1999);
  assert.deepEqual(
    [1, 2, 3, 4, 5, 6, 7, 8].map(n => getGroupPricing(n).onlinePerPersonUsd),
    [999, 999, 974, 974, 949, 949, 899, 899],
  );
});
