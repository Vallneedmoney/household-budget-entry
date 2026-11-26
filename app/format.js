// Money and date formatting for the Hartono Household Budget site.

export function money(amount) {
  const value = Number(amount) || 0;
  const sign = value < 0 ? '-' : '';
  const abs = Math.abs(value);
  return sign + '$' + abs.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyWhole(amount) {
  const value = Number(amount) || 0;
  const sign = value < 0 ? '-' : '';
  return sign + '$' + Math.abs(Math.round(value)).toLocaleString('en-US');
}

export function monthName(isoMonth) {
  const [year, month] = isoMonth.split('-').map(Number);
  const date = new Date(year, month - 1, 1);
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

export function prettyDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function monthOf(isoDate) {
  return isoDate.slice(0, 7);
}

export function percent(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}
