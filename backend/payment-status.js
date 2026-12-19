const { generateStatusToken } = require('./security');

function buildRushPayStatusResponse({ paymentReference, widgetSessionToken, ...extra }) {
  return {
    paymentReference,
    widgetSessionToken,
    statusToken: generateStatusToken(paymentReference),
    isMock: false,
    ...extra,
  };
}

module.exports = {
  buildRushPayStatusResponse,
};
