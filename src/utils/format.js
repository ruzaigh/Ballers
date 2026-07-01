export function formatDate(timestamp) {
  return new Date(timestamp).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
}

export function formatRelativeDate(timestamp) {
  const diff = Date.now() - timestamp;
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days}d ago`;
  return formatDate(timestamp);
}

export function formatStat(n) {
  return n ?? 0;
}

export function formatCurrency(amount) {
  const n = amount ?? 0;
  const sign = n < 0 ? '-' : '';
  return `${sign}R${Math.abs(n).toFixed(2)}`;
}
