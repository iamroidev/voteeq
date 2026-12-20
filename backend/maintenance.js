function isPaymentStatusPath(path) {
  return /^\/api\/payment\/status\/[^/]+$/.test(path);
}

function isMaintenanceExemptRequest(req) {
  if (!req || !req.path) return false;

  if (req.path === '/health') return true;
  if (req.path === '/api/site-status') return true;

  const method = String(req.method || '').toUpperCase();
  if (method === 'POST' && req.path === '/api/payment/webhook') return true;
  if (method === 'GET' && isPaymentStatusPath(req.path)) return true;

  return false;
}

module.exports = {
  isMaintenanceExemptRequest,
};
