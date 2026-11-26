// Month planner view: pick a month, compare income against spending on the chart,
// and see that month's category breakdown and biggest expenses.

import { CATEGORIES, categorySpending, monthTotals, monthsWithData, transactionsForMonth } from './data.js';
import { money, monthName } from './format.js';
import { drawMonthBars } from './charts.js';

export function renderMonth(state, root, rerender, selectedMonth) {
  const months = monthsWithData(state);
  const totals = monthTotals(state, selectedMonth);
  const spent = categorySpending(state, selectedMonth);
  const rows = transactionsForMonth(state, selectedMonth)
    .filter((tx) => tx.type === 'expense')
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);
  const trend = months.map((m) => {
    const t = monthTotals(state, m);
    return { label: monthName(m).split(' ')[0].slice(0, 3), income: t.income, spending: t.spending };
  });
  const breakdown = CATEGORIES
    .map((cat) => ({ name: cat.name, color: cat.color, value: spent[cat.name] || 0 }))
    .filter((c) => c.value > 0)
    .sort((a, b) => b.value - a.value);

  root.innerHTML = `
    <h1>Month planner</h1>
    <p class="page-lede">Compare months side by side, then dig into one month: what came in, what went
    out, and which categories ate the most.</p>

    <section class="card">
      <h2>Income vs spending, by month</h2>
      <canvas class="chart" id="bars" height="300" aria-label="Bar chart of income and spending for each month"></canvas>
      <p class="small muted">September to November 2026. Income is steady — two salaries and Maya's freelance
      work — while spending moves with the seasons: October's coats, November's car service.</p>
    </section>

    <div class="grid grid-main" style="margin-top:18px">
      <section class="card">
        <div class="field" style="max-width:280px">
          <label for="month-pick">Choose a month</label>
          <select id="month-pick">${months.map((m) => `<option value="${m}" ${m === selectedMonth ? 'selected' : ''}>${monthName(m)}</option>`).join('')}</select>
        </div>
        <div class="grid grid-3" style="margin-top:14px">
          <div><p class="stat-label">Income</p><p class="stat-value" style="font-size:1.4rem">${money(totals.income)}</p></div>
          <div><p class="stat-label">Spending</p><p class="stat-value" style="font-size:1.4rem">${money(totals.spending)}</p></div>
          <div><p class="stat-label">Left over</p><p class="stat-value ${totals.left >= 0 ? 'good' : 'warn'}" style="font-size:1.4rem">${money(totals.left)}</p></div>
        </div>
        <h3 style="margin-top:18px">Spending by category — ${monthName(selectedMonth)}</h3>
        <ul class="legend">
          ${breakdown.map((c) => `<li><span><span class="dot" style="background:${c.color}"></span>${c.name}</span><strong>${money(c.value)}</strong></li>`).join('')}
        </ul>
      </section>

      <section class="card">
        <h2>Biggest expenses — ${monthName(selectedMonth)}</h2>
        <ul class="list-plain">
          ${rows.map((tx) => `<li><span>${escapeHtml(tx.description)}</span><strong>${money(tx.amount)}</strong></li>`).join('')}
        </ul>
        <div class="callout" style="margin-top:16px">
          <strong>Planner's note.</strong> ${plannerNote(selectedMonth, totals)}
        </div>
        <p style="margin-top:14px"><a href="#/budgets">Adjust the budgets for this month &rarr;</a></p>
      </section>
    </div>`;

  drawMonthBars(root.querySelector('#bars'), trend);
  root.querySelector('#month-pick').addEventListener('change', (event) => {
    window.location.hash = '#/month/' + event.target.value;
  });
}

function plannerNote(month, totals) {
  if (month === '2026-11') {
    return 'November still has 4 days left and ' + money(totals.left) + ' unspent. Groceries are the only category running hot — the Costco run on Nov 15 did it. Keep the last dinners simple and the month lands under plan.';
  }
  if (month === '2026-10') {
    return 'October closed ' + money(totals.left) + ' ahead. The winter coats were the month\u2019s one big extra, and they were planned for — the kids will wear them until March.';
  }
  return 'September closed ' + money(totals.left) + ' ahead. A quiet month: rent, groceries and the regular bills, with $800 moved to the emergency fund on the 27th.';
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
