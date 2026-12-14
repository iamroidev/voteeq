export function isPaymentStatusHash(hash = window.location.hash) {
  if (!hash || !hash.startsWith('#/')) return false;
  const [path] = hash.substring(2).split('?');
  return path === 'payment-status';
}

export function isPaymentStatusPath(pathname = window.location.pathname) {
  const cleanPath = pathname.replace(/\/$/, '') || '/';
  return cleanPath === '/payment-status';
}

export function buildPaymentStatusHash(search = window.location.search) {
  return `#/payment-status${search || ''}`;
}
