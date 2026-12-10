function isMaintenanceExemptRequest(req) {
  const method = String(req.method || '').toUpperCase();
  const requestPath = req.path || '';

  if (requestPath === '/health') return true;
  if (requestPath === '/api/site-status') return true;
  if (method === 'POST' && requestPath === '/api/payment/webhook') return true;
  if (method === 'GET' && /^\/api\/payment\/status\/[^/]+$/.test(requestPath)) return true;

  return false;
}

module.exports = {
  isMaintenanceExemptRequest,
};
