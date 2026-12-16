const test = require('node:test');
const assert = require('node:assert/strict');

const { isMaintenanceExemptRequest } = require('../maintenance');

test('maintenance allows payment confirmation callbacks and status polling', () => {
  assert.equal(isMaintenanceExemptRequest('POST', '/api/payment/webhook'), true);
  assert.equal(isMaintenanceExemptRequest('GET', '/api/payment/status/rp_123'), true);
});

test('maintenance still blocks unrelated API and admin routes', () => {
  assert.equal(isMaintenanceExemptRequest('GET', '/api/categories'), false);
  assert.equal(isMaintenanceExemptRequest('POST', '/api/admin/login'), false);
  assert.equal(isMaintenanceExemptRequest('POST', '/api/payment/status/rp_123'), false);
});
