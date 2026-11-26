// Savings goals view: each goal's progress, adding money to a goal, and
// creating a new goal with its own target and date.

import { addGoal, addToGoal } from './data.js';
import { moneyWhole, percent, prettyDate } from './format.js';

export function renderGoals(state, root, rerender) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);

  root.innerHTML = `
    <h1>Savings goals</h1>
    <p class="page-lede">What the household is saving for, and how close each goal is. Add money to a
    goal whenever there is spare cash — it is counted the moment you save it.</p>

    <div class="grid grid-2">
      <div class="card"><p class="stat-label">Saved across all goals</p><p class="stat-value">${moneyWhole(totalSaved)}</p></div>
      <div class="card"><p class="stat-label">Combined targets</p><p class="stat-value">${moneyWhole(totalTarget)}</p>
        <p class="stat-sub">${percent(totalSaved, totalTarget)}% of the way there</p></div>
    </div>

    <div class="grid grid-2" style="margin-top:18px">
      ${state.goals.map((goal) => {
        const pct = percent(goal.saved, goal.target);
        const done = goal.saved >= goal.target;
        return `<section class="card goal-card">
          <h3><span>${escapeHtml(goal.name)}</span><span class="goal-amount">${moneyWhole(goal.saved)} / ${moneyWhole(goal.target)}</span></h3>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, pct)}%"></div></div>
          <p class="bar-note">${pct}% saved · ${done ? 'Goal reached!' : moneyWhole(goal.target - goal.saved) + ' to go'}</p>
          <p class="goal-date">Target date: ${prettyDate(goal.targetDate)}</p>
          <p>${escapeHtml(goal.note)}</p>
          <form class="goal-add" data-goal="${goal.id}">
            <div class="goal-actions">
              <input type="number" min="1" step="1" placeholder="Amount ($)" required aria-label="Amount to add to ${escapeHtml(goal.name)}">
              <button type="submit">Add to goal</button>
              <button type="button" class="secondary" data-quick="100">+$100</button>
              <button type="button" class="secondary" data-quick="50">+$50</button>
            </div>
            <p class="saved-note" hidden>Added — the bar above already moved.</p>
          </form>
        </section>`;
      }).join('')}
    </div>

    <section class="card">
      <h2>Start a new goal</h2>
      <form id="new-goal">
        <div class="form-row">
          <div class="field"><label for="ng-name">Goal name</label><input id="ng-name" required maxlength="60" placeholder="e.g. Christmas gifts"></div>
          <div class="field"><label for="ng-target">Target amount ($)</label><input id="ng-target" type="number" min="1" step="1" required placeholder="500"></div>
        </div>
        <div class="form-row">
          <div class="field"><label for="ng-saved">Already saved ($)</label><input id="ng-saved" type="number" min="0" step="1" value="0"></div>
          <div class="field"><label for="ng-date">Target date</label><input id="ng-date" type="date" value="2027-06-30" required></div>
        </div>
        <div class="field"><label for="ng-note">Why this goal? (optional)</label><input id="ng-note" maxlength="120" placeholder="e.g. So December feels calm, not panicked"></div>
        <button type="submit">Create goal</button>
        <p class="saved-note" id="ng-saved-note" hidden>Goal created — it is in the list above.</p>
      </form>
    </section>`;

  root.querySelectorAll('.goal-add').forEach((form) => {
    const input = form.querySelector('input[type="number"]');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      addToGoal(state, form.dataset.goal, input.value);
      form.querySelector('.saved-note').hidden = false;
      rerender();
    });
    form.querySelectorAll('[data-quick]').forEach((button) => {
      button.addEventListener('click', () => {
        addToGoal(state, form.dataset.goal, button.dataset.quick);
        form.querySelector('.saved-note').hidden = false;
        rerender();
      });
    });
  });

  root.querySelector('#new-goal').addEventListener('submit', (event) => {
    event.preventDefault();
    addGoal(state, {
      name: root.querySelector('#ng-name').value,
      target: root.querySelector('#ng-target').value,
      saved: root.querySelector('#ng-saved').value,
      targetDate: root.querySelector('#ng-date').value,
      note: root.querySelector('#ng-note').value,
    });
    root.querySelector('#ng-saved-note').hidden = false;
    rerender();
  });
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
