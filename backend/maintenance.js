function isMaintenanceExemptRequest(req) {
  const path = req.path;
  const method = String(req.method || '').toUpperCase();

  if (path === '/health') return true;
  if (path === '/api/site-status') return true;

  // Payment providers and returning customers must be able to confirm payments
  // even while the public site is locked for maintenance.
  if (method === 'POST' && path === '/api/payment/webhook') return true;
  if (method === 'GET' && /^\/api\/payment\/status\/[^/]+$/.test(path)) return true;

  return false;
}

module.exports = {
  isMaintenanceExemptRequest,
};
