// App bootstrap and hash router for the Hartono Household Budget site.
// Routes: #/ (dashboard), #/transactions, #/budgets, #/goals, #/month[/YYYY-MM].

import { CURRENT_MONTH, loadState } from './data.js';
import { monthName } from './format.js';
import { renderDashboard } from './views-dashboard.js';
import { renderTransactions } from './views-transactions.js';
import { renderBudgets } from './views-budgets.js';
import { renderGoals } from './views-goals.js';
import { renderMonth } from './views-month.js';

const state = loadState();
const viewRoot = document.querySelector('#view');
const monthBadge = document.querySelector('#month-badge');
monthBadge.textContent = monthName(CURRENT_MONTH);

const NAV_IDS = ['dashboard', 'transactions', 'budgets', 'goals', 'month'];

function setActiveNav(id) {
  document.querySelectorAll('[data-nav]').forEach((link) => {
    link.classList.toggle('active', link.dataset.nav === id);
  });
}

function render() {
  const hash = window.location.hash || '#/';
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const page = parts[0] || 'dashboard';
  const rerender = () => render();
  window.scrollTo(0, 0);

  if (page === 'transactions') {
    setActiveNav('transactions');
    renderTransactions(state, viewRoot, rerender, CURRENT_MONTH);
  } else if (page === 'budgets') {
    setActiveNav('budgets');
    renderBudgets(state, viewRoot, rerender, CURRENT_MONTH);
  } else if (page === 'goals') {
    setActiveNav('goals');
    renderGoals(state, viewRoot, rerender);
  } else if (page === 'month') {
    setActiveNav('month');
    const picked = parts[1] && /^\d{4}-\d{2}$/.test(parts[1]) ? parts[1] : CURRENT_MONTH;
    renderMonth(state, viewRoot, rerender, picked);
  } else {
    setActiveNav('dashboard');
    renderDashboard(state, viewRoot, rerender);
  }
}

window.addEventListener('hashchange', render);
render();
