// Seed data and the local store for the Hartono Household Budget site.
// All figures are the Hartono household's real September–November 2026 numbers.
// The site keeps its state in this browser only (localStorage); nothing is sent anywhere.

export const CURRENT_MONTH = '2026-11';
export const STORAGE_KEY = 'hartono-budget-v1';

export const CATEGORIES = [
  { name: 'Housing', color: '#2f5f7a' },
  { name: 'Groceries', color: '#2e7d4f' },
  { name: 'Transport', color: '#6a5a8c' },
  { name: 'Dining Out', color: '#d98e32' },
  { name: 'Utilities', color: '#4a7a8c' },
  { name: 'Entertainment', color: '#b3402e' },
  { name: 'Health', color: '#3a9e8f' },
  { name: 'Kids & School', color: '#c25e7a' },
  { name: 'Shopping', color: '#8c6d3f' },
  { name: 'Savings', color: '#1d4a38' },
];

export const BUDGETS_NOVEMBER = {
  Housing: 1850,
  Groceries: 950,
  Transport: 380,
  'Dining Out': 260,
  Utilities: 310,
  Entertainment: 180,
  Health: 240,
  'Kids & School': 420,
  Shopping: 300,
  Savings: 1260,
};

function seedTransactions() {
  const rows = [
    // September 2026 — a finished month, for the trend chart.
    ['2026-09-01', 'Salary — Daniel (Sep)', 'income', 4600, ''],
    ['2026-09-04', 'Freelance — Maya, branding job', 'income', 1800, ''],
    ['2026-09-01', 'Rent — Maple Court Apt 12B', 'expense', 1850, 'Housing'],
    ['2026-09-03', 'Groceries — Whole Foods', 'expense', 152.4, 'Groceries'],
    ['2026-09-06', 'Electric bill — City Power', 'expense', 91.2, 'Utilities'],
    ['2026-09-09', 'Groceries — Costco', 'expense', 198.75, 'Groceries'],
    ['2026-09-12', 'Car insurance — Geico', 'expense', 132, 'Transport'],
    ['2026-09-15', 'School supplies — Aisha & Ben', 'expense', 96.4, 'Kids & School'],
    ['2026-09-18', 'Dinner — Sari Rasa restaurant', 'expense', 71.5, 'Dining Out'],
    ['2026-09-21', 'Groceries — Trader Joe\u2019s', 'expense', 121.3, 'Groceries'],
    ['2026-09-24', 'Internet + phone', 'expense', 161, 'Utilities'],
    ['2026-09-27', 'Transfer to emergency fund', 'expense', 800, 'Savings'],
    ['2026-09-28', 'Movie night — cinema', 'expense', 44, 'Entertainment'],
    // October 2026 — a finished month.
    ['2026-10-01', 'Salary — Daniel (Oct)', 'income', 4600, ''],
    ['2026-10-07', 'Freelance — Maya, website project', 'income', 1150, ''],
    ['2026-10-18', 'Freelance — Maya, logo work', 'income', 750, ''],
    ['2026-10-01', 'Rent — Maple Court Apt 12B', 'expense', 1850, 'Housing'],
    ['2026-10-02', 'Groceries — Whole Foods', 'expense', 141.9, 'Groceries'],
    ['2026-10-05', 'Electric bill — City Power', 'expense', 88.6, 'Utilities'],
    ['2026-10-08', 'Groceries — Costco', 'expense', 203.45, 'Groceries'],
    ['2026-10-10', 'Kids swimming lessons', 'expense', 120, 'Kids & School'],
    ['2026-10-12', 'Gas — Shell', 'expense', 46.8, 'Transport'],
    ['2026-10-14', 'Dinner — Sari Rasa restaurant', 'expense', 66.25, 'Dining Out'],
    ['2026-10-16', 'Groceries — farmers market', 'expense', 79.6, 'Groceries'],
    ['2026-10-19', 'Dentist — Ben check-up', 'expense', 95, 'Health'],
    ['2026-10-21', 'Internet bill', 'expense', 79, 'Utilities'],
    ['2026-10-23', 'Takeaway — Thai Garden', 'expense', 38.9, 'Dining Out'],
    ['2026-10-25', 'Transfer to emergency fund', 'expense', 800, 'Savings'],
    ['2026-10-27', 'Winter coats — Aisha & Ben', 'expense', 148.5, 'Shopping'],
    ['2026-10-29', 'Groceries — Trader Joe\u2019s', 'expense', 126.35, 'Groceries'],
    ['2026-10-30', 'Concert tickets — Maya & Daniel', 'expense', 96, 'Entertainment'],
    // November 2026 — the current month, through Nov 26.
    ['2026-11-01', 'Salary — Daniel (Nov)', 'income', 4600, ''],
    ['2026-11-05', 'Freelance — Maya, design project', 'income', 1250, ''],
    ['2026-11-14', 'Freelance — Maya, logo work', 'income', 1000, ''],
    ['2026-11-01', 'Rent — Maple Court Apt 12B', 'expense', 1850, 'Housing'],
    ['2026-11-02', 'Groceries — Whole Foods', 'expense', 148.2, 'Groceries'],
    ['2026-11-02', 'Transfer to emergency fund', 'expense', 800, 'Savings'],
    ['2026-11-03', 'Gas — Shell', 'expense', 42.5, 'Transport'],
    ['2026-11-04', 'Electric bill — City Power', 'expense', 96.4, 'Utilities'],
    ['2026-11-05', 'Dinner — Sari Rasa restaurant', 'expense', 64, 'Dining Out'],
    ['2026-11-06', 'Netflix + Spotify', 'expense', 28.98, 'Entertainment'],
    ['2026-11-07', 'Groceries — Trader Joe\u2019s', 'expense', 132.75, 'Groceries'],
    ['2026-11-08', 'Kids swimming lessons', 'expense', 120, 'Kids & School'],
    ['2026-11-09', 'Pharmacy — vitamins', 'expense', 38.6, 'Health'],
    ['2026-11-10', 'Bus passes — Aisha & Ben', 'expense', 56, 'Transport'],
    ['2026-11-11', 'Groceries — farmers market', 'expense', 84.3, 'Groceries'],
    ['2026-11-12', 'Internet bill', 'expense', 79, 'Utilities'],
    ['2026-11-13', 'School lunch top-up', 'expense', 60, 'Kids & School'],
    ['2026-11-14', 'Takeaway pizza', 'expense', 32.5, 'Dining Out'],
    ['2026-11-15', 'Groceries — Costco', 'expense', 214.6, 'Groceries'],
    ['2026-11-16', 'Car service — oil & brakes', 'expense', 185, 'Transport'],
    ['2026-11-17', 'Water bill', 'expense', 54.2, 'Utilities'],
    ['2026-11-18', 'Books for Aisha', 'expense', 46.9, 'Kids & School'],
    ['2026-11-19', 'Groceries — Whole Foods', 'expense', 118.45, 'Groceries'],
    ['2026-11-20', 'Movie night — cinema', 'expense', 41, 'Entertainment'],
    ['2026-11-21', 'Gym — Maya', 'expense', 45, 'Health'],
    ['2026-11-22', 'Winter jackets — Aisha & Ben', 'expense', 129.99, 'Shopping'],
    ['2026-11-23', 'Groceries — Trader Joe\u2019s', 'expense', 141.8, 'Groceries'],
    ['2026-11-24', 'Dinner with friends', 'expense', 78.4, 'Dining Out'],
    ['2026-11-25', 'Phone bill', 'expense', 82, 'Utilities'],
    ['2026-11-26', 'Groceries — farmers market', 'expense', 96.55, 'Groceries'],
  ];
  return rows.map(([date, description, type, amount, category], i) => ({
    id: 'seed-' + (i + 1),
    date,
    description,
    type,
    amount,
    category,
  }));
}

function seedGoals() {
  return [
    { id: 'goal-1', name: 'Emergency fund', saved: 6400, target: 10000, targetDate: '2027-06-30', note: 'Six months of rent and bills, for the unexpected.' },
    { id: 'goal-2', name: 'Bali family holiday', saved: 1150, target: 3000, targetDate: '2027-03-31', note: 'Flights and a week by the beach for the four of us.' },
    { id: 'goal-3', name: 'New car down payment', saved: 2300, target: 8000, targetDate: '2027-12-31', note: 'Replacing the 2012 sedan before it gives up.' },
  ];
}

export function seedState() {
  return {
    transactions: seedTransactions(),
    budgets: { ...BUDGETS_NOVEMBER },
    goals: seedGoals(),
  };
}

export function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions) && parsed.budgets && Array.isArray(parsed.goals)) {
        return parsed;
      }
    }
  } catch {
    // Storage unavailable (private mode, hosting limits): fall back to seed data in memory.
  }
  const fresh = seedState();
  saveState(fresh);
  return fresh;
}

export function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Keep working in memory when storage is unavailable.
  }
}

export function nextId(prefix) {
  return prefix + '-' + Date.now().toString(36) + '-' + Math.floor(Math.random() * 1e6).toString(36);
}

export function addTransaction(state, fields) {
  const tx = {
    id: nextId('tx'),
    date: fields.date,
    description: fields.description.trim(),
    type: fields.type,
    amount: Math.round(Number(fields.amount) * 100) / 100,
    category: fields.type === 'income' ? '' : fields.category,
  };
  state.transactions.push(tx);
  saveState(state);
  return tx;
}

export function deleteTransaction(state, id) {
  state.transactions = state.transactions.filter((tx) => tx.id !== id);
  saveState(state);
}

export function setBudget(state, category, amount) {
  state.budgets[category] = Math.max(0, Math.round(Number(amount) * 100) / 100);
  saveState(state);
}

export function addToGoal(state, id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (!goal) return null;
  goal.saved = Math.round((goal.saved + Number(amount)) * 100) / 100;
  saveState(state);
  return goal;
}

export function addGoal(state, fields) {
  const goal = {
    id: nextId('goal'),
    name: fields.name.trim(),
    saved: Math.round(Number(fields.saved || 0) * 100) / 100,
    target: Math.round(Number(fields.target) * 100) / 100,
    targetDate: fields.targetDate,
    note: fields.note.trim(),
  };
  state.goals.push(goal);
  saveState(state);
  return goal;
}

// --- Read helpers -----------------------------------------------------------

export function transactionsForMonth(state, isoMonth) {
  return state.transactions
    .filter((tx) => tx.date.slice(0, 7) === isoMonth)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function monthTotals(state, isoMonth) {
  let income = 0;
  let spending = 0;
  for (const tx of state.transactions) {
    if (tx.date.slice(0, 7) !== isoMonth) continue;
    if (tx.type === 'income') income += tx.amount;
    else spending += tx.amount;
  }
  return { income, spending, left: income - spending };
}

export function categorySpending(state, isoMonth) {
  const totals = {};
  for (const cat of CATEGORIES) totals[cat.name] = 0;
  for (const tx of state.transactions) {
    if (tx.type !== 'expense' || tx.date.slice(0, 7) !== isoMonth) continue;
    if (tx.category in totals) totals[tx.category] += tx.amount;
  }
  return totals;
}

export function monthsWithData(state) {
  const months = new Set(state.transactions.map((tx) => tx.date.slice(0, 7)));
  return [...months].sort();
}
