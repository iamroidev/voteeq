function getRequestPath(req) {
  const rawPath = req.path || req.url || '';
  return rawPath.split('?')[0];
}

function isPaymentStatusPath(path) {
  return /^\/api\/payment\/status\/[^/]+$/.test(path);
}

function isMaintenanceExemptRequest(req) {
  const method = String(req.method || 'GET').toUpperCase();
  const path = getRequestPath(req);

  if (method === 'GET' && path === '/health') return true;
  if (method === 'GET' && path === '/api/site-status') return true;
  if (method === 'POST' && path === '/api/payment/webhook') return true;
  if (method === 'GET' && isPaymentStatusPath(path)) return true;

  return false;
}

module.exports = {
  isMaintenanceExemptRequest,
};
