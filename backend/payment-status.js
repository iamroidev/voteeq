const { generateStatusToken } = require('./security');

function createRushPayCheckoutResponse(paymentReference, widgetSessionToken, extra = {}) {
  return {
    paymentReference,
    widgetSessionToken,
    statusToken: generateStatusToken(paymentReference),
    isMock: false,
    ...extra,
  };
}

function createRushPayCallbackUrl(frontendBase) {
  return `${frontendBase}/#/payment-status`;
}

module.exports = {
  createRushPayCheckoutResponse,
  createRushPayCallbackUrl,
};
