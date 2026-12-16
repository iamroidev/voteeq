const PAYMENT_STATUS_PREFIX = '/api/payment/status/';

function isMaintenanceExemptRequest(method, path) {
  if (path === '/health') return true;
  if (path === '/api/site-status') return true;
  if (method === 'POST' && path === '/api/payment/webhook') return true;
  if (method === 'GET' && path.startsWith(PAYMENT_STATUS_PREFIX)) return true;
  return false;
}

module.exports = {
  isMaintenanceExemptRequest,
};
