/**
 * Formats an amount in Indian Rupees (en-IN).
 * @param {number} amount - Amount in rupees (e.g. 4500 or 4500.5)
 * @param {{ decimals?: number }} [options]
 * @returns {string}
 */
export function formatINR(amount, options = {}) {
  const { decimals = 0 } = options;
  const safeValue = Number.isFinite(Number(amount)) ? Number(amount) : 0;

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(safeValue);
}
