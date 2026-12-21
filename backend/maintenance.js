function normalizedPath(req) {
  if (req.path) return req.path;
  return (req.url || '').split('?')[0];
}

function isPaymentStatusPath(path) {
  return /^\/api\/payment\/status\/[^/]+$/.test(path);
}

function isMaintenanceExemptRequest(req) {
  const path = normalizedPath(req);
  const method = (req.method || 'GET').toUpperCase();

  if (path === '/health') return true;
  if (path === '/api/site-status') return true;
  if (method === 'POST' && path === '/api/payment/webhook') return true;
  if (method === 'GET' && isPaymentStatusPath(path)) return true;

  return false;
}

module.exports = {
  isMaintenanceExemptRequest,
  isPaymentStatusPath,
};
