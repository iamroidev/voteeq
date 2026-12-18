export function getPaymentStatusQuery(location = window.location) {
  const hash = location.hash || '';
  const hashQueryIndex = hash.indexOf('?');
  if (hash.startsWith('#/payment-status')) {
    return hashQueryIndex === -1 ? '' : hash.substring(hashQueryIndex);
  }

  const cleanPath = location.pathname.replace(/\/$/, '') || '/';
  if (cleanPath === '/payment-status') {
    return location.search || '';
  }

  return null;
}

export function isPaymentStatusRoute(location = window.location) {
  return getPaymentStatusQuery(location) !== null;
}
