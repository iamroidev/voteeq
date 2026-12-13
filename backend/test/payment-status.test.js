const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { buildRushPayCheckoutResponse } = require('../payment-status');
const { verifyStatusToken } = require('../security');

describe('buildRushPayCheckoutResponse', () => {
  it('signs the status token for the provider payment reference', () => {
    process.env.JWT_SECRET = 'test-status-secret';

    const payload = buildRushPayCheckoutResponse('rush_provider_ref_123', 'widget_session_123', {
      amount: 25,
    });

    assert.equal(payload.paymentReference, 'rush_provider_ref_123');
    assert.equal(payload.widgetSessionToken, 'widget_session_123');
    assert.equal(payload.isMock, false);
    assert.equal(payload.amount, 25);
    assert.equal(verifyStatusToken(payload.paymentReference, payload.statusToken), true);
    assert.equal(verifyStatusToken('local_provisional_ref', payload.statusToken), false);
  });
});
