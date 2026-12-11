const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { buildPaymentStatusUrl } = require('../payment-status');
const { verifyStatusToken } = require('../security');

describe('buildPaymentStatusUrl', () => {
  it('creates a status token that verifies against the provided payment reference', () => {
    const previousSecret = process.env.JWT_SECRET;
    process.env.JWT_SECRET = 'test-secret';

    try {
      const { statusToken, paymentStatusUrl } = buildPaymentStatusUrl('https://voteeq.online/', 'rp_live_ref_123');

      assert.equal(verifyStatusToken('rp_live_ref_123', statusToken), true);
      assert.equal(verifyStatusToken('v_provisional_ref', statusToken), false);
      assert.equal(paymentStatusUrl, `https://voteeq.online/#/payment-status?reference=rp_live_ref_123&token=${statusToken}`);
    } finally {
      if (previousSecret === undefined) {
        delete process.env.JWT_SECRET;
      } else {
        process.env.JWT_SECRET = previousSecret;
      }
    }
  });
});
