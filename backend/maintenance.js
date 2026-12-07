function isMaintenanceExemptRequest(req) {
  if (req.path === '/health') return true;
  if (req.path === '/api/site-status') return true;
  if (req.method === 'POST' && req.path === '/api/payment/webhook') return true;
  if (req.method === 'GET' && /^\/api\/payment\/status\/[^/]+$/.test(req.path)) return true;
  return false;
}

module.exports = {
  isMaintenanceExemptRequest,
};
