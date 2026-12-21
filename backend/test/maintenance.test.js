const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const {
  isMaintenanceExemptRequest,
  isPaymentStatusPath,
} = require('../maintenance');

function req(method, path) {
  return { method, path };
}

describe('maintenance exemptions', () => {
  it('allows health and site status checks', () => {
    assert.equal(isMaintenanceExemptRequest(req('GET', '/health')), true);
    assert.equal(isMaintenanceExemptRequest(req('GET', '/api/site-status')), true);
  });

  it('allows payment confirmation callbacks during maintenance', () => {
    assert.equal(isMaintenanceExemptRequest(req('POST', '/api/payment/webhook')), true);
    assert.equal(isMaintenanceExemptRequest(req('GET', '/api/payment/status/v_test_ref_001')), true);
  });

  it('keeps mutating and catalog endpoints locked', () => {
    assert.equal(isMaintenanceExemptRequest(req('POST', '/api/payment/status/v_test_ref_001')), false);
    assert.equal(isMaintenanceExemptRequest(req('GET', '/api/nominees')), false);
    assert.equal(isMaintenanceExemptRequest(req('POST', '/api/admin/login')), false);
  });

  it('matches one concrete payment status reference segment', () => {
    assert.equal(isPaymentStatusPath('/api/payment/status/tix_123'), true);
    assert.equal(isPaymentStatusPath('/api/payment/status/'), false);
    assert.equal(isPaymentStatusPath('/api/payment/status/tix_123/extra'), false);
  });
});
