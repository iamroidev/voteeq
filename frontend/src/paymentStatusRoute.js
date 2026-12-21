export function isPaymentStatusRoute(location = window.location) {
  const path = location.pathname.replace(/\/$/, '') || '/';
  if (path === '/payment-status') return true;

  const hash = location.hash || '';
  return hash === '#/payment-status' || hash.startsWith('#/payment-status?');
}
