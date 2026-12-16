const { generateStatusToken } = require('./security');

function rushPayCheckoutResponse({ paymentReference, widgetSessionToken, ...rest }) {
  return {
    ...rest,
    paymentReference,
    widgetSessionToken,
    statusToken: generateStatusToken(paymentReference),
    isMock: false,
  };
}

module.exports = {
  rushPayCheckoutResponse,
};
