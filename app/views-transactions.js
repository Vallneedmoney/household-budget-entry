// Transactions view: every movement of money, filterable by type, category and
// text, with an add form and per-row delete. Totals update with the filters.

import { CATEGORIES, addTransaction, deleteTransaction, transactionsForMonth } from './data.js';
import { money, monthName, prettyDate } from './format.js';

export function renderTransactions(state, root, rerender, month) {
  const all = transactionsForMonth(state, month);
  const filters = { type: 'all', category: 'all', search: '' };

  root.innerHTML = `
    <h1>Transactions — ${monthName(month)}</h1>
    <p class="page-lede">Everything in and out this month. Filter the list, add a new transaction,
    or remove one that was entered by mistake.</p>

    <section class="card">
      <h2>Add a transaction</h2>
      <form id="add-form">
        <div class="form-row">
          <div class="field"><label for="tx-desc">What was it?</label><input id="tx-desc" required maxlength="80" placeholder="e.g. Groceries — Whole Foods"></div>
          <div class="field"><label for="tx-amount">Amount ($)</label><input id="tx-amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></div>
        </div>
        <div class="form-row">
          <div class="field"><label for="tx-type">Type</label><select id="tx-type"><option value="expense">Spending</option><option value="income">Income</option></select></div>
          <div class="field"><label for="tx-cat">Category</label><select id="tx-cat">${CATEGORIES.map((c) => `<option>${c.name}</option>`).join('')}</select></div>
        </div>
        <div class="field"><label for="tx-date">Date</label><input id="tx-date" type="date" value="${month}-26" required></div>
        <button type="submit">Add transaction</button>
        <p class="saved-note" id="tx-saved" hidden>Saved — it is in the list below.</p>
      </form>
    </section>

    <section class="card" style="margin-top:18px">
      <h2>${all.length} transactions</h2>
      <div class="filter-bar">
        <div class="field"><label for="f-type">Type</label><select id="f-type">
          <option value="all">All</option><option value="income">Income</option><option value="expense">Spending</option>
        </select></div>
        <div class="field"><label for="f-cat">Category</label><select id="f-cat">
          <option value="all">All categories</option>${CATEGORIES.map((c) => `<option>${c.name}</option>`).join('')}
        </select></div>
        <div class="field grow"><label for="f-search">Search</label><input id="f-search" type="search" placeholder="Search description…"></div>
      </div>
      <div id="tx-table"></div>
    </section>`;

  const typeSelect = root.querySelector('#tx-type');
  const catSelect = root.querySelector('#tx-cat');
  typeSelect.addEventListener('change', () => {
    catSelect.disabled = typeSelect.value === 'income';
  });

  root.querySelector('#add-form').addEventListener('submit', (event) => {
    event.preventDefault();
    addTransaction(state, {
      description: root.querySelector('#tx-desc').value,
      amount: root.querySelector('#tx-amount').value,
      type: typeSelect.value,
      category: catSelect.value,
      date: root.querySelector('#tx-date').value,
    });
    root.querySelector('#tx-saved').hidden = false;
    rerender();
  });

  const tableHost = root.querySelector('#tx-table');

  function applyFilters() {
    const rows = all.filter((tx) => {
      if (filters.type !== 'all' && tx.type !== filters.type) return false;
      if (filters.category !== 'all' && tx.category !== filters.category) return false;
      if (filters.search && !tx.description.toLowerCase().includes(filters.search.toLowerCase())) return false;
      return true;
    });
    const income = rows.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const spending = rows.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    tableHost.innerHTML = rows.length === 0
      ? '<p class="empty">No transactions match these filters.</p>'
      : `<div class="table-scroll"><table>
          <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="amount">Amount</th><th></th></tr></thead>
          <tbody>
            ${rows.map((tx) => `<tr>
              <td>${prettyDate(tx.date)}</td>
              <td>${escapeHtml(tx.description)}</td>
              <td>${tx.type === 'income' ? 'Income' : escapeHtml(tx.category)}</td>
              <td class="amount ${tx.type === 'income' ? 'in' : 'out'}">${tx.type === 'income' ? '+' : '−'}${money(tx.amount)}</td>
              <td><button class="small danger" data-delete="${tx.id}" type="button">Delete</button></td>
            </tr>`).join('')}
          </tbody>
          <tfoot><tr class="total-row">
            <td colspan="3">${rows.length} shown · income ${money(income)} · spending ${money(spending)}</td>
            <td class="amount">${money(income - spending)}</td><td></td>
          </tr></tfoot>
        </table></div>`;
    tableHost.querySelectorAll('[data-delete]').forEach((button) => {
      button.addEventListener('click', () => {
        deleteTransaction(state, button.dataset.delete);
        rerender();
      });
    });
  }

  root.querySelector('#f-type').addEventListener('change', (e) => { filters.type = e.target.value; applyFilters(); });
  root.querySelector('#f-cat').addEventListener('change', (e) => { filters.category = e.target.value; applyFilters(); });
  root.querySelector('#f-search').addEventListener('input', (e) => { filters.search = e.target.value; applyFilters(); });
  applyFilters();
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
