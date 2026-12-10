const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { buildRushPayStatusFields } = require('../payment-status');
const { verifyStatusToken } = require('../security');

describe('buildRushPayStatusFields', () => {
  it('signs the status token for the stored RushPay payment reference', () => {
    const originalJwtSecret = process.env.JWT_SECRET;
    process.env.JWT_SECRET = 'test-secret';
    try {
      const fields = buildRushPayStatusFields('rushpay_provider_ref_123');

      assert.deepEqual(Object.keys(fields).sort(), ['paymentReference', 'statusToken']);
      assert.equal(fields.paymentReference, 'rushpay_provider_ref_123');
      assert.equal(verifyStatusToken(fields.paymentReference, fields.statusToken), true);
      assert.equal(verifyStatusToken('temporary_mock_ref', fields.statusToken), false);
    } finally {
      if (originalJwtSecret === undefined) {
        delete process.env.JWT_SECRET;
      } else {
        process.env.JWT_SECRET = originalJwtSecret;
      }
    }
  });

  it('requires a payment reference', () => {
    assert.throws(() => buildRushPayStatusFields(''), /paymentReference is required/);
  });
});
