const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { isMaintenanceExemptRequest } = require('../maintenance');

function request(method, path) {
  return { method, path };
}

describe('isMaintenanceExemptRequest', () => {
  it('allows health and site status checks during maintenance', () => {
    assert.equal(isMaintenanceExemptRequest(request('GET', '/health')), true);
    assert.equal(isMaintenanceExemptRequest(request('GET', '/api/site-status')), true);
  });

  it('allows payment confirmation endpoints during maintenance', () => {
    assert.equal(isMaintenanceExemptRequest(request('POST', '/api/payment/webhook')), true);
    assert.equal(isMaintenanceExemptRequest(request('GET', '/api/payment/status/rp_123')), true);
  });

  it('does not allow other public or admin APIs during maintenance', () => {
    assert.equal(isMaintenanceExemptRequest(request('GET', '/api/categories')), false);
    assert.equal(isMaintenanceExemptRequest(request('POST', '/api/admin/login')), false);
    assert.equal(isMaintenanceExemptRequest(request('POST', '/api/payment/status/rp_123')), false);
  });
});
