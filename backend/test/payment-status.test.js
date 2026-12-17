const assert = require('node:assert/strict');
const test = require('node:test');

const { buildRushPayCheckoutResponse } = require('../payment-status');
const { verifyStatusToken } = require('../security');

test('RushPay checkout response signs the actual provider payment reference', () => {
  const originalJwtSecret = process.env.JWT_SECRET;
  process.env.JWT_SECRET = 'test-payment-status-secret';
  try {
    const response = buildRushPayCheckoutResponse({
      paymentReference: 'RUSHPAY-REAL-REF',
      widgetSessionToken: 'widget-session-token',
      pricing: { totalDue: 10 },
    });

    assert.equal(response.paymentReference, 'RUSHPAY-REAL-REF');
    assert.equal(response.widgetSessionToken, 'widget-session-token');
    assert.equal(response.isMock, false);
    assert.equal(verifyStatusToken(response.paymentReference, response.statusToken), true);
    assert.equal(verifyStatusToken('provisional-reference', response.statusToken), false);
  } finally {
    if (originalJwtSecret === undefined) {
      delete process.env.JWT_SECRET;
    } else {
      process.env.JWT_SECRET = originalJwtSecret;
    }
  }
});
