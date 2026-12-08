const { test } = require('node:test');
const assert = require('node:assert/strict');
const {
  isMaintenanceExemptRequest,
  isPaymentStatusPath,
} = require('../maintenance');

function req(method, path) {
  return { method, path };
}

test('maintenance exempts health and site status checks', () => {
  assert.equal(isMaintenanceExemptRequest(req('GET', '/health')), true);
  assert.equal(isMaintenanceExemptRequest(req('GET', '/api/site-status')), true);
});

test('maintenance allows provider webhooks to confirm completed payments', () => {
  assert.equal(isMaintenanceExemptRequest(req('POST', '/api/payment/webhook')), true);
  assert.equal(isMaintenanceExemptRequest(req('GET', '/api/payment/webhook')), false);
});

test('maintenance allows signed payment status lookups only on the exact status route', () => {
  assert.equal(isMaintenanceExemptRequest(req('GET', '/api/payment/status/rp_123')), true);
  assert.equal(isPaymentStatusPath('/api/payment/status/rp_123/extra'), false);
  assert.equal(isMaintenanceExemptRequest(req('POST', '/api/payment/status/rp_123')), false);
});

test('maintenance blocks ordinary API routes', () => {
  assert.equal(isMaintenanceExemptRequest(req('GET', '/api/nominees')), false);
  assert.equal(isMaintenanceExemptRequest(req('POST', '/api/admin/login')), false);
});
