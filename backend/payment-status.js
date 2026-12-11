const { generateStatusToken } = require('./security');

function buildPaymentStatusUrl(frontendBase, reference) {
  const base = String(frontendBase || '').replace(/\/$/, '');
  const statusToken = generateStatusToken(reference);
  const params = new URLSearchParams({ reference });
  if (statusToken) {
    params.set('token', statusToken);
  }

  return {
    statusToken,
    paymentStatusUrl: `${base}/#/payment-status?${params.toString()}`,
  };
}

module.exports = {
  buildPaymentStatusUrl,
};
