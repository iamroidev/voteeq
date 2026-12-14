const { test } = require('node:test');
const assert = require('node:assert/strict');
const { isMaintenanceExemptRequest } = require('../maintenance');
const { generateStatusToken, verifyStatusToken } = require('../security');

function req(method, path) {
  return { method, path };
}

test('maintenance exempts health and site status checks', () => {
  assert.equal(isMaintenanceExemptRequest(req('GET', '/health')), true);
  assert.equal(isMaintenanceExemptRequest(req('GET', '/api/site-status')), true);
});

test('maintenance allows payment confirmation endpoints to complete settled payments', () => {
  assert.equal(isMaintenanceExemptRequest(req('POST', '/api/payment/webhook')), true);
  assert.equal(isMaintenanceExemptRequest(req('GET', '/api/payment/status/rushpay_ref_001')), true);
});

test('maintenance keeps normal public and admin APIs locked', () => {
  assert.equal(isMaintenanceExemptRequest(req('GET', '/api/nominees')), false);
  assert.equal(isMaintenanceExemptRequest(req('POST', '/api/admin/login')), false);
  assert.equal(isMaintenanceExemptRequest(req('POST', '/api/payment/status/rushpay_ref_001')), false);
});

test('payment status tokens are bound to the exact stored payment reference', () => {
  const previousSecret = process.env.JWT_SECRET;
  process.env.JWT_SECRET = 'test-secret';

  try {
    const provisionalRef = 'v_provisional';
    const providerRef = 'rushpay_provider';
    const provisionalToken = generateStatusToken(provisionalRef);
    const providerToken = generateStatusToken(providerRef);

    assert.equal(verifyStatusToken(providerRef, provisionalToken), false);
    assert.equal(verifyStatusToken(providerRef, providerToken), true);
  } finally {
    if (previousSecret === undefined) {
      delete process.env.JWT_SECRET;
    } else {
      process.env.JWT_SECRET = previousSecret;
    }
  }
});
