import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { calculateTotal } from '../src/utils/pricing.js';

describe('pricing', () => {
  it('calculates total with VIP row and promo', () => {
    const movie = { price: 10 };
    const hall = { priceMultiplier: 1, vipRows: ['A'] };
    const result = calculateTotal({ movie, hall, seats: ['A1', 'C1'], promo: { discountPercent: 10 } });
    // A1: 10+3=13, C1: 10, subtotal 23, discount 2.30, total 20.70
    assert.equal(result.subtotal, 23);
    assert.equal(result.discount, 2.3);
    assert.equal(result.total, 20.7);
  });
  it('calculates total without promo', () => {
    const result = calculateTotal({ movie: { price: 12 }, hall: { priceMultiplier: 1, vipRows: [] }, seats: ['D1'], promo: null });
    assert.equal(result.total, 12);
  });
});
