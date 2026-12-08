const { test } = require('node:test');
const assert = require('node:assert/strict');
const {
  generateStatusToken,
  verifyStatusToken,
} = require('../security');

test('payment status tokens are bound to the exact payment reference', () => {
  process.env.JWT_SECRET = 'test-secret';

  const providerReference = 'rushpay_provider_reference';
  const provisionalReference = 'local_provisional_reference';
  const token = generateStatusToken(providerReference);

  assert.equal(verifyStatusToken(providerReference, token), true);
  assert.equal(verifyStatusToken(provisionalReference, token), false);
});
