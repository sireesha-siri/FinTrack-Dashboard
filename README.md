# FinTrack — Finance Dashboard

![FinTrack](https://img.shields.io/badge/FinTrack-Finance%20Dashboard-28a2f5?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.2.4-61dafb?style=for-the-badge&logo=react)
![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-2.11.2-764abc?style=for-the-badge&logo=redux)
![Vite](https://img.shields.io/badge/Vite-8.0.1-646cff?style=for-the-badge&logo=vite)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4.3-38bdf8?style=for-the-badge&logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

A modern, interactive personal finance dashboard built with React 19, Vite 8, Tailwind CSS 3, Redux Toolkit 2, MUI 7, and Recharts 3. Features dark/light mode, role-based UI, animated charts, CSV/JSON export, and full transaction management — all powered by mock data with localStorage persistence.

---

## 📸 Preview

| Dark Mode | Light Mode |
|---|---|
| Dashboard with glowing summary cards, area trend chart, donut breakdown | Clean light theme with subtle glow and smooth hover transitions |

---

## ✨ Features

### 🗂 Dashboard Overview
- 4 animated summary cards — Total Balance, Total Income, Total Expenses, Savings Rate
- Each card has its own persistent glow animation (blue, green, rose, purple) in both dark and light mode
- Count-up number animation on page load
- Hover lift effect with enhanced glow on all cards

### 📈 Visualizations
- **Balance Trend** — 30-day area chart showing running balance with gradient fill
- **Spending Breakdown** — Interactive donut chart with full category legend, animated mini progress bars, percentage tooltips, and glow dot on active slice
- **Monthly Bar Chart** — Income vs Expense grouped bars with gradient fills and custom tooltip
- **Income vs Expense Line Chart** — Multi-line trend across last 6 months (Insights page)
- **Spending Radar Chart** — Radial distribution of top spending categories with legend and axis labels

### 💳 Transactions
- Full transaction list with Description, Category, Date, Type, Amount columns
- **Search** — real-time search across description and category
- **Filter** — by type (all / income / expense) and by category
- **Sort** — by date (newest/oldest) and amount (high/low)
- **Add transaction** — modal form (Admin role only)
- **Edit transaction** — inline edit via modal (Admin role only)
- **Delete transaction** — with confirmation (Admin role only)
- Row hover clearly visible in both dark and light mode
- Footer shows transaction count and net total of current filtered view

### 🔐 Role-Based UI
- **Viewer** — read-only, cannot add, edit, or delete
- **Admin** — full access, edit/delete buttons appear on hover
- Role switcher in sidebar bottom, persisted to localStorage
- Topbar avatar and label updates to reflect current role

### 💡 Insights
- Top spending category card
- Savings rate with contextual advice
- Net balance with cash flow status
- Total transaction count with income/expense split
- Month-over-month income and expense comparison with % delta
- Color-coded MoM cards (green = good, rose = needs attention)
- Border sweep animation on insight cards on hover

### 🌗 Dark / Light Mode
- Animated toggle switch with Sun/Moon icons
- Smooth transition across all components
- Persisted to localStorage
- Glow effects tuned for both themes — vivid in dark, subtle in light

### 💾 Data Persistence
- All state (transactions, role, theme) saved to localStorage via Redux store subscriber
- Survives page refresh without a backend

### 📤 Export
- Export current filtered transaction view as **CSV**
- Export current filtered transaction view as **JSON**
- Available on the Transactions page

### 📱 Responsive Design
- Mobile-first layout
- Slide-in sidebar on mobile with overlay backdrop
- Adaptive grid — single column on mobile, multi-column on desktop
- All charts use `ResponsiveContainer` for fluid sizing

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19.2.4 | UI framework |
| React DOM | 19.2.4 | React DOM renderer |
| Vite | 8.0.1 | Build tool and dev server |
| @vitejs/plugin-react | 6.0.1 | Vite React plugin |
| Tailwind CSS | 3.4.3 | Utility-first styling |
| PostCSS | 8.4.38 | CSS processing |
| Autoprefixer | 10.4.19 | CSS vendor prefixes |
| MUI Material | 7.3.9 | UI component library |
| MUI Icons Material | 7.3.9 | Material design icons |
| @emotion/react | 11.14.0 | MUI styling engine |
| @emotion/styled | 11.14.1 | MUI styled components |
| Redux Toolkit | 2.11.2 | Global state management |
| React Redux | 9.2.0 | Redux React bindings |
| React Router DOM | 7.14.0 | Client-side routing |
| Recharts | 3.8.1 | All chart visualizations |
| Framer Motion | 12.38.0 | Animations and transitions |
| Lucide React | 1.7.0 | Icons throughout the UI |
| date-fns | 4.1.0 | Date formatting and generation |
| ESLint | 9.39.4 | Code linting |

---

## 📁 Project Structure
```
fintrack/
├── public/
│   └── favicon.svg
├── src/
│   ├── app/
│   │   └── store.js                  # Redux store with localStorage persistence
│   ├── components/
│   │   ├── Dashboard/
│   │   │   ├── SummaryCards.jsx      # 4 glowing gradient summary cards
│   │   │   ├── BalanceTrend.jsx      # 30-day area chart
│   │   │   ├── SpendingBreakdown.jsx # Donut chart with full legend
│   │   │   ├── MonthlyBarChart.jsx   # Income vs expense bar chart
│   │   │   └── RecentTransactions.jsx# Last 6 transactions list
│   │   ├── Transactions/
│   │   │   ├── TransactionList.jsx   # Full table with search/filter/sort
│   │   │   └── TransactionForm.jsx   # Add/edit modal form
│   │   ├── Insights/
│   │   │   └── InsightsPanel.jsx     # Analytics, radar, MoM comparison
│   │   ├── Layout/
│   │   │   ├── Sidebar.jsx           # Nav sidebar, desktop + mobile
│   │   │   ├── Topbar.jsx            # Header with theme toggle and role badge
│   │   │   └── Layout.jsx            # Shell layout with outlet
│   │   └── common/
│   │       ├── ThemeToggle.jsx       # Animated dark/light toggle
│   │       ├── RoleToggle.jsx        # Viewer/Admin switcher
│   │       └── CountUp.jsx           # Animated number count-up
│   ├── features/
│   │   ├── transactions/
│   │   │   └── transactionsSlice.js  # CRUD + filter reducers and selectors
│   │   ├── theme/
│   │   │   └── themeSlice.js         # Dark/light toggle reducer
│   │   └── role/
│   │       └── roleSlice.js          # Viewer/Admin reducer
│   ├── pages/
│   │   ├── DashboardPage.jsx         # Main dashboard layout
│   │   ├── TransactionsPage.jsx      # Transactions page
│   │   └── InsightsPage.jsx          # Insights page
│   ├── data/
│   │   └── mockData.js               # 60 auto-generated transactions + chart helpers
│   ├── hooks/
│   │   └── useExport.js              # CSV and JSON export hook
│   ├── utils/
│   │   └── helpers.js                # Currency, date, export, summary helpers
│   ├── App.jsx                       # Router setup + dark class sync
│   ├── main.jsx                      # React root + Redux Provider
│   └── index.css                     # Tailwind + custom component classes
├── .gitignore
├── index.html                        # HTML entry + Google Fonts + favicon
├── package.json                      # Dependencies and scripts
├── tailwind.config.js                # Tailwind theme + custom tokens
├── postcss.config.js                 # PostCSS config
├── vite.config.js                    # Vite config
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher — [Download](https://nodejs.org)
- **npm** v9 or higher (comes with Node.js)

Verify your versions:
```bash
node --version   # should be >= 18
npm --version    # should be >= 9
```

### Installation
```bash
# Step 1 — Clone the repository
git clone https://github.com/YOUR_USERNAME/fintrack.git
cd fintrack

# Step 2 — Install all dependencies
npm install

# Step 3 — Start the development server
npm run dev

# Step 4 — Open in browser
# http://localhost:5173
```

### Available Scripts
```bash
# Start development server with hot reload
npm run dev

# Build optimised production bundle
npm run build

# Preview the production build locally
npm run preview

# Run ESLint code linter
npm run lint
```

---

## ☁️ Deployment

### Deploy to Vercel (Recommended)
```bash
# Option 1 — Vercel CLI
npm install -g vercel
vercel

# Option 2 — Push to GitHub then:
# 1. Go to vercel.com
# 2. Import your GitHub repository
# 3. Vercel auto-detects Vite settings:
#    Build Command : npm run build
#    Output Dir    : dist
#    Install CMD   : npm install
```

### Deploy to Netlify
```bash
# Option 1 — Netlify CLI
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist

# Option 2 — Drag and drop the dist/ folder at:
# app.netlify.com/drop
```

### Deploy to GitHub Pages
```bash
# Step 1 — Install gh-pages
npm install -D gh-pages

# Step 2 — Add to package.json scripts section
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"

# Step 3 — Update vite.config.js
export default defineConfig({
  base: '/fintrack/',
  plugins: [react()],
})

# Step 4 — Deploy
npm run deploy
```

---

## 🎨 Design System

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| Brand Blue | `#28a2f5` | Primary accent, links, active states |
| Emerald | `#10b981` | Income, positive values, savings |
| Rose | `#f43f5e` | Expenses, negative values, alerts |
| Violet | `#8b5cf6` | Savings rate card, shopping category |
| Amber | `#f59e0b` | Food & Dining category |
| Dark Background | `#0d1117` | Dark mode page background |
| Dark Card | `#161b27` | Dark mode card background |
| Light Background | `#f0f4ff` | Light mode page background |

### Typography

| Font | Weight | Usage |
|---|---|---|
| Syne | 600–800 | Headings, card values, logo |
| DM Sans | 300–600 | Body text, labels, descriptions |
| JetBrains Mono | 400–500 | Monospace values |

### Glow Effects

Each summary card has its own persistent pulsing glow animation:

| Card | Color | Dark Opacity | Light Opacity |
|---|---|---|---|
| Balance | Blue `#28a2f5` | 0.25 → 0.55 | 0.18 |
| Income | Green `#10b981` | 0.25 → 0.55 | 0.18 |
| Expenses | Rose `#f43f5e` | 0.25 → 0.55 | 0.18 |
| Savings | Purple `#8b5cf6` | 0.25 → 0.55 | 0.18 |

---

## 🔐 Role-Based UI

FinTrack simulates frontend RBAC without a backend:

| Feature | Viewer | Admin |
|---|---|---|
| View dashboard | ✅ | ✅ |
| View transactions | ✅ | ✅ |
| View insights | ✅ | ✅ |
| Add transaction | ❌ | ✅ |
| Edit transaction | ❌ | ✅ |
| Delete transaction | ❌ | ✅ |
| Export CSV / JSON | ✅ | ✅ |
| Switch theme | ✅ | ✅ |

Switch roles using the **Viewer / Admin toggle** at the bottom of the sidebar. The selected role persists to localStorage.

---

## 📊 Mock Data

60 transactions are auto-generated on first load using `date-fns` 4.x across a 90-day window:

- **Income categories** — Salary, Freelance, Investment ($500–$5,000 each)
- **Expense categories** — Food & Dining, Shopping, Transport, Entertainment, Health, Utilities, Rent ($10–$800 each)
- ~38% of transactions are income, ~62% are expenses
- All dates are randomised within the last 90 days
- Data persists to localStorage after first generation so edits survive refresh

---

## 🧠 State Management

Redux Toolkit 2.x manages three slices:
```
store
├── transactions
│   ├── items[]        — all transaction records (persisted)
│   └── filters{}      — search, type, category, sortBy, sortOrder
├── theme
│   └── dark           — boolean, true = dark mode (persisted)
└── role
    └── current        — 'viewer' | 'admin' (persisted)
```

The store subscribes to every state change and serialises to `localStorage` under the key `finvue-state`. On app boot, `preloadedState` rehydrates from localStorage automatically.

---

## ✅ Assignment Features Checklist

- [x] Dashboard Overview with Summary Cards
- [x] Time-Based Visualization — Balance Trend (Area Chart)
- [x] Categorical Visualization — Spending Breakdown (Donut Chart)
- [x] Transaction List with Details — Description, Category, Date, Type, Amount
- [x] Transaction Filtering — by type and category
- [x] Transaction Sorting and Search — by date, amount, keyword
- [x] Role-Based UI — Viewer read-only, Admin full CRUD access
- [x] Insights Section — top category, savings rate, MoM, radar chart
- [x] State Management — Redux Toolkit 2 with localStorage persistence
- [x] Responsive Design — mobile sidebar, adaptive grids, fluid charts
- [x] Dark Mode — animated toggle, persisted to localStorage
- [x] Data Persistence — localStorage via Redux store subscriber
- [x] Export Functionality — CSV and JSON of filtered view
- [x] Animations and Transitions — Framer Motion 12 throughout
- [x] Multiple Chart Types — Area, Bar, Donut, Line, Radar
- [x] Interactive Charts — custom tooltips, active shape expansion, hover states

---

## 🧩 Technical Decisions and Trade-offs

### Redux Toolkit over Context API
The application manages three independent state domains — transactions (with complex filtering logic), theme, and role — all requiring persistence. Redux Toolkit provides structured slice reducers, the powerful `createSelector` pattern via `selectFilteredTransactions`, and Redux DevTools for debugging. The trade-off is slightly more boilerplate than Context, but the scalability and debuggability justify it for a dashboard of this complexity.

### Recharts over Chart.js or Victory
Recharts is built natively for React 19 with a fully declarative API, built-in `ResponsiveContainer`, and composable primitives. It supports all five required chart types (area, bar, pie/donut, line, radar) from one library with zero configuration. The trade-off is a larger bundle than a single-chart library, but having one consistent charting API across all visualisations is worth it.

### Framer Motion over CSS-only Animations
Framer Motion's `layoutId` drives the sidebar active indicator, `AnimatePresence` handles modal and filter panel mount/unmount with exit animations, and spring physics on the theme toggle feel physically natural. CSS `@keyframes` handles persistent effects (glow pulses, border sweeps) where performance matters most. The two approaches complement each other.

### Procedural Mock Data over Static JSON
Generating 60 transactions with `date-fns` 4.x across a 90-day window ensures all charts render with realistic distributions on first load. Static JSON would require manual crafting to populate the balance trend, monthly bars, and radar meaningfully. The trade-off is a small generation cost at startup, which is negligible.

### Trade-offs and Limitations
- No backend means RBAC is purely frontend — not secure for production
- localStorage 5MB limit is sufficient for mock data but would need IndexedDB at production scale
- Clearing localStorage resets all data to the generated mock set — acceptable for a demo
- React Router DOM v7 and React 19 are the latest major versions — some third-party library peer dependency warnings may appear but do not affect functionality

---

## 📝 License

MIT — free to use, modify, and distribute.

---

## 👤 Author

Built as a **Frontend Developer Intern** assignment submission.

> FinTrack demonstrates proficiency in React 19 component architecture, Redux Toolkit 2 state management, data visualisation with Recharts 3, physics-based animation with Framer Motion 12, responsive design with Tailwind CSS 3, role-based UI patterns, and production-ready project structure.#   F i n T r a c k - D a s h b o a r d  
 