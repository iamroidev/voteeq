export function isPaymentStatusLocation(location = window.location) {
  const cleanPath = location.pathname.replace(/\/$/, '') || '/';
  if (cleanPath === '/payment-status') return true;

  const rawHash = location.hash || '';
  if (!rawHash.startsWith('#/')) return false;
  return rawHash.substring(2).split('?')[0] === 'payment-status';
}

export function normalizePaymentStatusLocation(location = window.location, history = window.history, title = document.title) {
  const cleanPath = location.pathname.replace(/\/$/, '') || '/';
  if (cleanPath === '/payment-status') {
    history.replaceState({}, title, `/#/payment-status${location.search}`);
  }
}
