const test = require('node:test');
const assert = require('node:assert/strict');

const { rushPayCheckoutResponse } = require('../payment-status');
const { generateStatusToken, verifyStatusToken } = require('../security');

test('RushPay checkout response signs the provider reference saved in the database', () => {
  process.env.JWT_SECRET = 'test-status-token-secret';
  const provisionalReference = 'v_local_placeholder';
  const paymentReference = 'rp_live_provider_reference';

  const response = rushPayCheckoutResponse({
    paymentReference,
    widgetSessionToken: 'widget_session_token',
    statusToken: generateStatusToken(provisionalReference),
  });

  assert.equal(response.paymentReference, paymentReference);
  assert.equal(response.widgetSessionToken, 'widget_session_token');
  assert.equal(verifyStatusToken(paymentReference, response.statusToken), true);
  assert.equal(verifyStatusToken(provisionalReference, response.statusToken), false);
  assert.equal(response.isMock, false);
});
