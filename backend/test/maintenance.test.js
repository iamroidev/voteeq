const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { isMaintenanceExemptRequest } = require('../maintenance');
const { buildRushPayStatusResponse } = require('../payment-status');
const { verifyStatusToken } = require('../security');

function req(method, path) {
  return { method, path };
}

describe('maintenance payment exemptions', () => {
  it('allows health and site-status probes during maintenance', () => {
    assert.equal(isMaintenanceExemptRequest(req('GET', '/health')), true);
    assert.equal(isMaintenanceExemptRequest(req('GET', '/api/site-status')), true);
  });

  it('allows payment confirmation callbacks during maintenance', () => {
    assert.equal(isMaintenanceExemptRequest(req('POST', '/api/payment/webhook')), true);
    assert.equal(isMaintenanceExemptRequest(req('GET', '/api/payment/status/rp_live_123')), true);
  });

  it('continues blocking public and admin APIs during maintenance', () => {
    assert.equal(isMaintenanceExemptRequest(req('GET', '/api/nominees')), false);
    assert.equal(isMaintenanceExemptRequest(req('POST', '/api/admin/login')), false);
    assert.equal(isMaintenanceExemptRequest(req('POST', '/api/payment/status/rp_live_123')), false);
  });
});

describe('RushPay payment status tokens', () => {
  it('signs the provider reference returned to the browser', () => {
    const previousSecret = process.env.JWT_SECRET;
    process.env.JWT_SECRET = 'test-status-secret';

    try {
      const payload = buildRushPayStatusResponse({
        paymentReference: 'rp_live_reference_001',
        widgetSessionToken: 'widget_session_001',
      });

      assert.equal(verifyStatusToken('rp_live_reference_001', payload.statusToken), true);
      assert.equal(verifyStatusToken('v_provisional_reference', payload.statusToken), false);
    } finally {
      if (previousSecret === undefined) {
        delete process.env.JWT_SECRET;
      } else {
        process.env.JWT_SECRET = previousSecret;
      }
    }
  });
});
