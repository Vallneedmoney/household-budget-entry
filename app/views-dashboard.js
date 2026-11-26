// Dashboard view: the month at a glance — money left, income vs spending,
// where the money went, budget health, savings goals and recent activity.

import { CATEGORIES, CURRENT_MONTH, addTransaction, categorySpending, monthTotals, transactionsForMonth } from './data.js';
import { money, moneyWhole, monthName, percent, prettyDate } from './format.js';
import { drawDonut } from './charts.js';

export function renderDashboard(state, root, rerender) {
  const month = CURRENT_MONTH;
  const totals = monthTotals(state, month);
  const spentByCat = categorySpending(state, month);
  const plannedTotal = Object.values(state.budgets).reduce((a, b) => a + b, 0);
  const savingsRate = totals.income > 0 ? Math.round(((totals.income - totals.spending) / totals.income) * 100) : 0;
  const daysLeft = 30 - 26; // November has 30 days; today is Nov 26.
  const recent = transactionsForMonth(state, month).slice(0, 8);

  const segments = CATEGORIES
    .map((cat) => ({ name: cat.name, color: cat.color, value: spentByCat[cat.name] || 0 }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);

  const topBudgets = CATEGORIES
    .map((cat) => ({ name: cat.name, planned: state.budgets[cat.name] || 0, spent: spentByCat[cat.name] || 0 }))
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 5);

  root.innerHTML = `
    <section class="hero">
      <h1>November budget, Hartono household</h1>
      <p class="lede">Daniel &amp; Maya, with Aisha and Ben. Four days left in the month — here is exactly
      where the household stands, and what is left to spend.</p>
      <p class="left-big">${moneyWhole(totals.left)} <small>left to spend in November</small></p>
      <p class="stat-sub" style="color:#cfe0d4">Income ${moneyWhole(totals.income)} · spent ${moneyWhole(totals.spending)} · ${daysLeft} days to go</p>
    </section>

    <div class="grid grid-3" style="margin-top:18px">
      <div class="card">
        <p class="stat-label">Income so far</p>
        <p class="stat-value">${moneyWhole(totals.income)}</p>
        <p class="stat-sub">Salary $4,600 + freelance $2,250</p>
      </div>
      <div class="card">
        <p class="stat-label">Spent so far</p>
        <p class="stat-value">${moneyWhole(totals.spending)}</p>
        <p class="stat-sub">of ${moneyWhole(plannedTotal)} planned for the month</p>
      </div>
      <div class="card">
        <p class="stat-label">Saving this month</p>
        <p class="stat-value ${savingsRate >= 15 ? 'good' : ''}">${savingsRate}%</p>
        <p class="stat-sub">${moneyWhole(totals.left)} of income not spent yet</p>
      </div>
    </div>

    <div class="grid grid-main" style="margin-top:18px">
      <section class="card">
        <h2>Where the money went</h2>
        <div class="chart-wrap"><canvas class="chart" id="donut" height="260" aria-label="Donut chart of November spending by category"></canvas></div>
        <ul class="legend">
          ${segments.map((s) => `<li><span><span class="dot" style="background:${s.color}"></span>${s.name}</span><strong>${money(s.value)}</strong></li>`).join('')}
        </ul>
      </section>

      <section class="card">
        <h2>Budgets to watch</h2>
        ${topBudgets.map((b) => {
          const pct = percent(b.spent, b.planned);
          const over = b.spent > b.planned;
          const full = !over && pct >= 100;
          const near = !over && !full && pct >= 85;
          return `<div class="bar-row">
            <div class="bar-head"><strong>${b.name}</strong><span>${money(b.spent)} of ${money(b.planned)}${over ? '<span class="pill over">over budget</span>' : full ? '<span class="pill ok">fully used</span>' : near ? '<span class="pill ok">almost there</span>' : ''}</span></div>
            <div class="bar-track"><div class="bar-fill ${over ? 'over' : near ? 'near' : ''}" style="width:${Math.min(100, pct)}%"></div></div>
            <p class="bar-note">${over ? money(b.spent - b.planned) + ' over — see Budgets to fix it.' : money(b.planned - b.spent) + ' left · ' + pct + '% used'}</p>
          </div>`;
        }).join('')}
        <p><a href="#/budgets">See all budgets &rarr;</a></p>
      </section>
    </div>

    <div class="grid grid-main" style="margin-top:18px">
      <section class="card">
        <h2>Recent transactions</h2>
        <div class="table-scroll"><table>
          <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="amount">Amount</th></tr></thead>
          <tbody>
            ${recent.map((tx) => `<tr>
              <td>${prettyDate(tx.date)}</td>
              <td>${escapeHtml(tx.description)}</td>
              <td>${tx.type === 'income' ? 'Income' : escapeHtml(tx.category)}</td>
              <td class="amount ${tx.type === 'income' ? 'in' : 'out'}">${tx.type === 'income' ? '+' : '−'}${money(tx.amount)}</td>
            </tr>`).join('')}
          </tbody>
        </table></div>
        <p style="margin-top:12px"><a href="#/transactions">All transactions &rarr;</a></p>
      </section>

      <section class="card">
        <h2>Savings goals</h2>
        ${state.goals.map((g) => {
          const pct = percent(g.saved, g.target);
          return `<div class="bar-row">
            <div class="bar-head"><strong>${escapeHtml(g.name)}</strong><span>${moneyWhole(g.saved)} of ${moneyWhole(g.target)}</span></div>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, pct)}%"></div></div>
            <p class="bar-note">${pct}% saved · ${moneyWhole(g.target - g.saved)} to go</p>
          </div>`;
        }).join('')}
        <p><a href="#/goals">Manage savings goals &rarr;</a></p>
        <div class="callout good" style="margin-top:14px">
          <strong>On track.</strong> At November's pace the emergency fund reaches its $10,000 target in June 2027.
        </div>
      </section>
    </div>

    <section class="card">
      <h2>Add a transaction</h2>
      <p class="page-lede">Record money in or out right now — it updates the dashboard, budgets and month planner at once.</p>
      <form id="quick-add">
        <div class="form-row">
          <div class="field"><label for="qa-desc">What was it?</label><input id="qa-desc" required maxlength="80" placeholder="e.g. Groceries — Whole Foods"></div>
          <div class="field"><label for="qa-amount">Amount ($)</label><input id="qa-amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></div>
        </div>
        <div class="form-row">
          <div class="field"><label for="qa-type">Type</label><select id="qa-type"><option value="expense">Spending</option><option value="income">Income</option></select></div>
          <div class="field"><label for="qa-cat">Category</label><select id="qa-cat">${CATEGORIES.map((c) => `<option>${c.name}</option>`).join('')}</select></div>
        </div>
        <div class="field"><label for="qa-date">Date</label><input id="qa-date" type="date" value="2026-11-26" required></div>
        <button type="submit">Add transaction</button>
        <p class="saved-note" id="qa-saved" hidden>Saved — the numbers above already include it.</p>
      </form>
    </section>`;

  drawDonut(root.querySelector('#donut'), segments);

  const typeSelect = root.querySelector('#qa-type');
  const catSelect = root.querySelector('#qa-cat');
  typeSelect.addEventListener('change', () => {
    catSelect.disabled = typeSelect.value === 'income';
  });
  root.querySelector('#quick-add').addEventListener('submit', (event) => {
    event.preventDefault();
    addTransaction(state, {
      description: root.querySelector('#qa-desc').value,
      amount: root.querySelector('#qa-amount').value,
      type: typeSelect.value,
      category: catSelect.value,
      date: root.querySelector('#qa-date').value,
    });
    root.querySelector('#qa-saved').hidden = false;
    rerender();
  });
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
