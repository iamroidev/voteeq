const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { isMaintenanceExemptRequest } = require('../maintenance');

const request = (method, path) => ({ method, path });

describe('maintenance exemptions', () => {
  it('allows health checks and maintenance status', () => {
    assert.equal(isMaintenanceExemptRequest(request('GET', '/health')), true);
    assert.equal(isMaintenanceExemptRequest(request('GET', '/api/site-status')), true);
  });

  it('allows payment confirmation callbacks while the public site is locked', () => {
    assert.equal(isMaintenanceExemptRequest(request('POST', '/api/payment/webhook')), true);
    assert.equal(isMaintenanceExemptRequest(request('GET', '/api/payment/status/rp_123')), true);
  });

  it('does not allow unrelated API routes or wrong methods', () => {
    assert.equal(isMaintenanceExemptRequest(request('GET', '/api/nominees')), false);
    assert.equal(isMaintenanceExemptRequest(request('POST', '/api/payment/status/rp_123')), false);
    assert.equal(isMaintenanceExemptRequest(request('GET', '/api/payment/webhook')), false);
  });
});
