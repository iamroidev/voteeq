const { generateStatusToken } = require('./security');

function buildRushPayCheckoutResponse(paymentReference, widgetSessionToken, extra = {}) {
  if (!paymentReference) {
    throw new Error('RushPay payment reference is required');
  }
  if (!widgetSessionToken) {
    throw new Error('RushPay widget session token is required');
  }

  return {
    ...extra,
    paymentReference,
    widgetSessionToken,
    statusToken: generateStatusToken(paymentReference),
    isMock: false,
  };
}

module.exports = {
  buildRushPayCheckoutResponse,
};
