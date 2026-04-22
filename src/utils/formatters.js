import { format, formatDistanceToNow, isToday, isYesterday, parseISO } from 'date-fns';

/**
 * Format currency with proper symbol and thousands separator.
 * @param {number} amount 
 * @param {string} currency - Currency code (default: USD)
 * @returns {string}
 */
export function formatCurrency(amount, currency = 'USD') {
  const absAmount = Math.abs(amount);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(absAmount);
}

/**
 * Format amount for display with sign.
 * @param {number} amount 
 * @param {string} type - 'income' or 'expense'
 * @returns {string}
 */
export function formatAmountWithSign(amount, type, currency = 'USD') {
  const formatted = formatCurrency(amount, currency);
  return type === 'income' ? `+${formatted}` : `-${formatted}`;
}

/**
 * Format a compact large number.
 * e.g. 42350 -> "$42,350.00"
 */
export function formatBalance(amount, currency = 'USD') {
  return formatCurrency(amount, currency);
}

/**
 * Format a date string.
 * Returns "Today", "Yesterday", or formatted date.
 */
export function formatDate(dateString) {
  const date = typeof dateString === 'string' ? parseISO(dateString) : dateString;
  if (isToday(date)) return 'Today';
  if (isYesterday(date)) return 'Yesterday';
  return format(date, 'MMM dd, yyyy');
}

/**
 * Format date for transaction display.
 */
export function formatTransactionDate(dateString) {
  const date = typeof dateString === 'string' ? parseISO(dateString) : dateString;
  if (isToday(date)) return 'Today';
  if (isYesterday(date)) return 'Yesterday';
  return format(date, 'MMM dd');
}

/**
 * Format relative time.
 */
export function formatRelativeTime(dateString) {
  const date = typeof dateString === 'string' ? parseISO(dateString) : dateString;
  return formatDistanceToNow(date, { addSuffix: true });
}

/**
 * Get month name.
 */
export function getMonthName(monthIndex) {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return months[monthIndex];
}

/**
 * Calculate percentage.
 */
export function calcPercentage(value, total) {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
}

/**
 * Generate a unique ID.
 */
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}
