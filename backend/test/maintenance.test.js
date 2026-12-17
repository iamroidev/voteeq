const assert = require('node:assert/strict');
const test = require('node:test');

const { isMaintenanceExemptRequest } = require('../maintenance');

function request(method, path) {
  return { method, path };
}

test('maintenance allows payment confirmation endpoints', () => {
  assert.equal(isMaintenanceExemptRequest(request('POST', '/api/payment/webhook')), true);
  assert.equal(isMaintenanceExemptRequest(request('GET', '/api/payment/status/rushpay_123')), true);
});

test('maintenance does not allow checkout or admin endpoints', () => {
  assert.equal(isMaintenanceExemptRequest(request('POST', '/api/payment/initialize')), false);
  assert.equal(isMaintenanceExemptRequest(request('GET', '/api/admin/audit-logs')), false);
});

test('maintenance keeps only health and status probes public', () => {
  assert.equal(isMaintenanceExemptRequest(request('GET', '/health')), true);
  assert.equal(isMaintenanceExemptRequest(request('GET', '/api/site-status')), true);
  assert.equal(isMaintenanceExemptRequest(request('GET', '/api/payment/status')), false);
});
