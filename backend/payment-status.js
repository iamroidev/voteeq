const { generateStatusToken } = require('./security');

function buildRushPayCheckoutResponse({ paymentReference, widgetSessionToken, ...extra }) {
  return {
    paymentReference,
    widgetSessionToken,
    statusToken: generateStatusToken(paymentReference),
    isMock: false,
    ...extra,
  };
}

module.exports = {
  buildRushPayCheckoutResponse,
};
