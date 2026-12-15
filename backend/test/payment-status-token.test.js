const { describe, it, before } = require('node:test');
const assert = require('node:assert/strict');
const { verifyStatusToken } = require('../security');
const { statusTokenForReference } = require('../payment-status');

describe('statusTokenForReference', () => {
  before(() => {
    process.env.JWT_SECRET = 'test-status-token-secret';
  });

  it('signs the actual provider reference used for payment status lookups', () => {
    const provisionalReference = 'v_provisional_reference';
    const providerReference = 'rp_provider_reference';

    const token = statusTokenForReference(providerReference);

    assert.equal(verifyStatusToken(providerReference, token), true);
    assert.equal(verifyStatusToken(provisionalReference, token), false);
  });

  it('rejects empty references', () => {
    assert.throws(() => statusTokenForReference(''), /Payment reference is required/);
  });
});
