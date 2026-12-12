/**
 * Format currency to Indian style (₹)
 */
export const formatCurrency = (amount) => {
  if (amount === undefined || amount === null) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format timestamp to readable time
 */
export const formatTime = (isoString) => {
  const date = new Date(isoString);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
};

export const formatIndianCurrency = value => {
  const amount = Number(value);

  if (isNaN(amount)) return '₹0';

  const format = (num, suffix) =>
    `₹${num.toFixed(2).replace(/\.?0+$/, '')}${suffix}`;

  if (amount >= 10000000) {
    return format(amount / 10000000, 'Cr');
  }

  if (amount >= 100000) {
    return format(amount / 100000, 'L');
  }

  if (amount >= 1000) {
    return format(amount / 1000, 'T');
  }

  return `₹${amount}`;
};