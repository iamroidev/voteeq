const { generateStatusToken } = require('./security');

function buildRushPayStatusFields(paymentReference) {
  if (!paymentReference) {
    throw new Error('paymentReference is required');
  }

  return {
    paymentReference,
    statusToken: generateStatusToken(paymentReference),
  };
}

module.exports = {
  buildRushPayStatusFields,
};
