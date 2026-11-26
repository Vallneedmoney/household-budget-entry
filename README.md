[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Vallneedmoney/household-budget-entry/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Vallneedmoney/household-budget-entry/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

# Hartono Household Budget

A working household budget site for the Hartono household — Daniel & Maya, with Aisha and Ben.
It runs entirely from static files, works offline in desktop Chrome and on a phone, and keeps
everything in the browser: nothing is sent anywhere.

## What it does

- **Dashboard** — November 2026 at a glance: money left to spend, income vs spending,
  a donut chart of spending by category, budgets to watch, recent transactions and savings goals.
- **Transactions** — every movement of money, filterable by type, category and search,
  with an add form and per-row delete. Totals follow the filters.
- **Budgets** — one planned amount per category against what was actually spent, with
  over-budget warnings. Every planned amount is editable and saves immediately.
- **Savings goals** — emergency fund, Bali family holiday and a new car, each with progress,
  quick add buttons and a form to start a new goal.
- **Month planner** — income vs spending bars for September–November 2026, a month picker
  with that month's category breakdown and biggest expenses.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — or open `app/index.html` directly from any static server
with `app/` at its root.

## Layout

- `app/index.html` — the shell: header, navigation, footer
- `app/style.css` — the whole design (system fonts only, no network)
- `app/main.js` — bootstrap and hash router
- `app/data.js` — seed data (Sep–Nov 2026) and the local store
- `app/format.js` — money and date formatting
- `app/charts.js` — canvas donut and bar charts, no library
- `app/views-dashboard.js`, `app/views-transactions.js`, `app/views-budgets.js`,
  `app/views-goals.js`, `app/views-month.js` — one view per file
- `main.ts` — hands the site in (copies `app/` and `screenshots/`, writes `dossier.json`)
- `screenshots/` — renders of the site in the browser, desktop and phone sizes

## License

MIT — see [LICENSE](LICENSE).
