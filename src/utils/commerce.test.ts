import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/products';
import {
  calculateCartTotals,
  filterAndSortProducts,
  rowHasDifferences,
  recommendSetup,
  validateCheckoutForm,
  generateOrderCode,
} from './commerce';

test('calculateCartTotals computes subtotal, free express threshold, promo codes, and tax', () => {
  const smallOrder = calculateCartTotals(
    [{ productId: 'volt-65w-adapter', finishId: 'midnight', finishName: 'Midnight Black', quantity: 2 }],
    PRODUCTS,
  );
  assert.equal(smallOrder.itemCount, 2);
  assert.equal(smallOrder.subtotal, 118);
  assert.equal(smallOrder.shipping, 18);
  assert.equal(smallOrder.freeShippingRemaining, 132);

  const largeOrderWithPromo = calculateCartTotals(
    [{ productId: 'soundstage-one', finishId: 'midnight', finishName: 'Midnight Black', quantity: 1 }],
    PRODUCTS,
    { promoCode: 'praxoriq10', shippingMethod: 'standard' },
  );
  assert.equal(largeOrderWithPromo.subtotal, 429);
  assert.equal(largeOrderWithPromo.discount, 42.9);
  assert.equal(largeOrderWithPromo.shipping, 0);
  assert.equal(largeOrderWithPromo.freeShippingRemaining, 0);
  assert.equal(largeOrderWithPromo.appliedPromo?.code, 'PRAXORIQ10');

  const criticalShippingOrder = calculateCartTotals(
    [{ productId: 'soundstage-one', finishId: 'titanium', finishName: 'Brushed Titanium', quantity: 1 }],
    PRODUCTS,
    { promoCode: 'BERLIN25', shippingMethod: 'critical' },
  );
  assert.equal(criticalShippingOrder.discount, 25);
  assert.equal(criticalShippingOrder.shipping, 25);
});

test('filterAndSortProducts filters by category, search query, stock, and price sort', () => {
  const ganResults = filterAndSortProducts(PRODUCTS, {
    category: 'Charging Equipment',
    search: 'GaN',
    priceRange: 'all',
    inStockOnly: true,
    sortBy: 'price-asc',
  });
  assert.ok(ganResults.length >= 3);
  assert.ok(ganResults.every((p) => p.category === 'Charging Equipment'));
  for (let i = 1; i < ganResults.length; i++) {
    assert.ok(ganResults[i].price >= ganResults[i - 1].price);
  }
});

test('rowHasDifferences accurately detects matching vs differing comparison specs', () => {
  assert.equal(rowHasDifferences(['3-Year Shield', '3-Year Shield', '3-Year Shield']), false);
  assert.equal(rowHasDifferences(['265 g', '340 g', '265 g']), true);
  assert.equal(rowHasDifferences(['Single Value']), false);
});

test('recommendSetup returns valid product IDs across workflow preferences', () => {
  const validIds = new Set(PRODUCTS.map((p) => p.id));
  const cases = [
    recommendSetup({ focus: 'acoustic', workstation: 'macbook', budget: 'flagship' }),
    recommendSetup({ focus: 'desk', workstation: 'multi-monitor', budget: 'advanced' }),
    recommendSetup({ focus: 'travel', workstation: 'mobile-rig', budget: 'flagship' }),
  ];

  for (const rec of cases) {
    assert.ok(rec.productIds.length >= 2);
    assert.ok(rec.confidence >= 90);
    for (const id of rec.productIds) {
      assert.ok(validIds.has(id), `Expected valid product id: ${id}`);
    }
  }
});

test('validateCheckoutForm catches empty/invalid fields and accepts valid data', () => {
  const emptyErrors = validateCheckoutForm({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    paymentMethod: 'card',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  });
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.firstName);
  assert.ok(emptyErrors.cardNumber);

  const validErrors = validateCheckoutForm({
    email: 'elena.weber@berlin-studio.de',
    firstName: 'Elena',
    lastName: 'Weber',
    address: 'Torstrasse 114',
    city: 'Berlin',
    postalCode: '10119',
    country: 'Germany',
    paymentMethod: 'card',
    cardNumber: '4242 4242 4242 4242',
    cardExpiry: '08 / 28',
    cardCvc: '782',
  });
  assert.deepEqual(validErrors, {});
});

test('generateOrderCode formats deterministic PRX allocation code', () => {
  assert.equal(generateOrderCode(1796024849201), 'PRX-849201');
});
