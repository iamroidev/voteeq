const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { verifyStatusToken } = require('../security');
const { createRushPayCheckoutResponse, createRushPayCallbackUrl } = require('../payment-status');

describe('payment status helpers', () => {
  it('signs RushPay checkout tokens with the provider payment reference', () => {
    process.env.JWT_SECRET = 'test-secret';

    const response = createRushPayCheckoutResponse('rushpay_actual_ref', 'widget_token', {
      amount: 25,
    });

    assert.equal(response.paymentReference, 'rushpay_actual_ref');
    assert.equal(response.widgetSessionToken, 'widget_token');
    assert.equal(response.amount, 25);
    assert.equal(verifyStatusToken('rushpay_actual_ref', response.statusToken), true);
    assert.equal(verifyStatusToken('local_provisional_ref', response.statusToken), false);
  });

  it('does not put a provisional token in the RushPay creation callback URL', () => {
    assert.equal(createRushPayCallbackUrl('https://voteeq.online'), 'https://voteeq.online/#/payment-status');
  });
});
