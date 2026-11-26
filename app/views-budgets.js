// Budgets view: one planned amount per category, against what was actually spent.
// Every planned amount is editable and saves immediately.

import { CATEGORIES, categorySpending, setBudget } from './data.js';
import { money, monthName, percent } from './format.js';

export function renderBudgets(state, root, rerender, month) {
  const spent = categorySpending(state, month);
  const plannedTotal = Object.values(state.budgets).reduce((a, b) => a + b, 0);
  const spentTotal = Object.values(spent).reduce((a, b) => a + b, 0);
  const over = CATEGORIES.filter((c) => (spent[c.name] || 0) > (state.budgets[c.name] || 0));

  root.innerHTML = `
    <h1>Budgets — ${monthName(month)}</h1>
    <p class="page-lede">What the household planned to spend in each category, against what it actually
    spent. Change any planned amount and it saves straight away.</p>

    <div class="grid grid-3">
      <div class="card"><p class="stat-label">Planned spending</p><p class="stat-value">${money(plannedTotal)}</p></div>
      <div class="card"><p class="stat-label">Actually spent</p><p class="stat-value">${money(spentTotal)}</p></div>
      <div class="card"><p class="stat-label">Difference</p>
        <p class="stat-value ${spentTotal <= plannedTotal ? 'good' : 'warn'}">${money(plannedTotal - spentTotal)}</p>
        <p class="stat-sub">${spentTotal <= plannedTotal ? 'under plan — well done' : 'over plan'}</p>
      </div>
    </div>

    ${over.length > 0 ? `<div class="callout" style="margin-top:18px"><strong>${over.length} categor${over.length === 1 ? 'y' : 'ies'} over budget:</strong>
      ${over.map((c) => `${c.name} by ${money((spent[c.name] || 0) - (state.budgets[c.name] || 0))}`).join(', ')}.
      Either move money from a category with room, or raise the plan — but only if the month can still afford it.</div>` : ''}

    <div class="grid grid-2" style="margin-top:18px">
      ${CATEGORIES.map((cat) => {
        const planned = state.budgets[cat.name] || 0;
        const used = spent[cat.name] || 0;
        const pct = percent(used, planned);
        const isOver = used > planned;
        return `<section class="card">
          <h2><span class="dot" style="background:${cat.color}"></span>${cat.name}
            ${isOver ? '<span class="pill over">over budget</span>' : '<span class="pill ok">on track</span>'}</h2>
          <div class="bar-track"><div class="bar-fill ${isOver ? 'over' : pct >= 85 ? 'near' : ''}" style="width:${Math.min(100, pct)}%"></div></div>
          <p class="bar-note">${money(used)} spent of ${money(planned)} planned · ${pct}% used · ${isOver ? money(used - planned) + ' over' : money(planned - used) + ' left'}</p>
          <form class="budget-form" data-category="${cat.name}">
            <div class="field"><label for="budget-${cat.name.replace(/[^a-z]/gi, '')}">Planned amount ($)</label>
            <input id="budget-${cat.name.replace(/[^a-z]/gi, '')}" type="number" min="0" step="1" value="${planned}" required></div>
            <button type="submit" class="secondary small">Save plan</button>
            <span class="saved-note" hidden>Saved.</span>
          </form>
        </section>`;
      }).join('')}
    </div>

    <section class="card">
      <h2>How the plan was set</h2>
      <p>The Hartonos set November's plan from October's actual spending, then trimmed dining out and
      entertainment by $40 each to put $80 more into the emergency fund. Housing is fixed rent; groceries
      get the biggest flexible slice because four people eat three meals a day. The plan is a guide, not a
      punishment — when a category goes over, the household moves money from one with room rather than
      pretending it did not happen.</p>
    </section>`;

  root.querySelectorAll('.budget-form').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = form.querySelector('input');
      setBudget(state, form.dataset.category, input.value);
      form.querySelector('.saved-note').hidden = false;
      rerender();
    });
  });
}
