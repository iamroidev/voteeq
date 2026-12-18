function isMaintenanceExemptRequest(req) {
  if (!req || !req.path) return false;
  if (req.path === '/health') return true;
  if (req.path === '/api/site-status') return true;
  if (req.method === 'POST' && req.path === '/api/payment/webhook') return true;
  if (req.method === 'GET' && req.path.startsWith('/api/payment/status/')) return true;
  return false;
}

module.exports = {
  isMaintenanceExemptRequest,
};
