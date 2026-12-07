const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { generateStatusToken, verifyStatusToken } = require('../security');

describe('payment status tokens', () => {
  const originalSecret = process.env.JWT_SECRET;

  before(() => {
    process.env.JWT_SECRET = 'test-status-token-secret';
  });

  after(() => {
    if (originalSecret === undefined) {
      delete process.env.JWT_SECRET;
    } else {
      process.env.JWT_SECRET = originalSecret;
    }
  });

  it('only verifies for the payment reference it was generated for', () => {
    const token = generateStatusToken('rp_provider_reference');

    assert.equal(verifyStatusToken('rp_provider_reference', token), true);
    assert.equal(verifyStatusToken('local_provisional_reference', token), false);
  });
});
