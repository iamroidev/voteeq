const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { isMaintenanceExemptRequest, isPaymentStatusPath } = require('../maintenance');

function req(method, path) {
  return { method, path };
}

describe('maintenance allowlist', () => {
  it('allows provider callbacks and token-protected status checks during maintenance', () => {
    assert.equal(isMaintenanceExemptRequest(req('POST', '/api/payment/webhook')), true);
    assert.equal(isMaintenanceExemptRequest(req('GET', '/api/payment/status/rushpay_ref_123')), true);
  });

  it('keeps checkout and admin API routes blocked during maintenance', () => {
    assert.equal(isMaintenanceExemptRequest(req('POST', '/api/payment/initialize')), false);
    assert.equal(isMaintenanceExemptRequest(req('GET', '/api/admin/nominees')), false);
  });

  it('only treats complete payment status URLs as status paths', () => {
    assert.equal(isPaymentStatusPath('/api/payment/status/ref_123'), true);
    assert.equal(isPaymentStatusPath('/api/payment/status'), false);
    assert.equal(isPaymentStatusPath('/api/payment/status/ref_123/extra'), false);
  });
});
