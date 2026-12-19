export function isPaymentStatusRoute(win = window) {
  const path = (win.location.pathname || '').replace(/\/$/, '') || '/';
  if (path === '/payment-status') return true;

  const hashPath = (win.location.hash || '').split('?')[0];
  return hashPath === '#/payment-status';
}

export function paymentStatusHashFromPath(win = window) {
  const query = win.location.search || '';
  return `${win.location.origin}/#/payment-status${query}`;
}
