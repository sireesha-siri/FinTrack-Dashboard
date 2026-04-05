import { subDays, format } from 'date-fns';

// We export icon component names as strings — resolved in components via catIcons map
// No emojis anywhere — all icons are Lucide React components used in components directly

const categoryColors = {
  'Food & Dining':  '#f59e0b',
  'Shopping':       '#8b5cf6',
  'Transport':      '#3b82f6',
  'Entertainment':  '#ec4899',
  'Health':         '#10b981',
  'Utilities':      '#6366f1',
  'Salary':         '#28a2f5',
  'Freelance':      '#34d399',
  'Investment':     '#14b8a6',
  'Rent':           '#f43f5e',
};

// Icon names as strings — actual Lucide components are mapped in every UI component
const categoryIconNames = {
  'Food & Dining':  'Utensils',
  'Shopping':       'ShoppingBag',
  'Transport':      'Car',
  'Entertainment':  'Film',
  'Health':         'Heart',
  'Utilities':      'Zap',
  'Salary':         'Briefcase',
  'Freelance':      'Code2',
  'Investment':     'TrendingUp',
  'Rent':           'Home',
};

function randomBetween(min, max) {
  return +(Math.random() * (max - min) + min).toFixed(2);
}

export const generateTransactions = () => {
  const incomeCategories  = ['Salary', 'Freelance', 'Investment'];
  const expenseCategories = [
    'Food & Dining', 'Shopping', 'Transport',
    'Entertainment', 'Health', 'Utilities', 'Rent',
  ];

  const transactions = [];

  for (let i = 0; i < 60; i++) {
    const isIncome = Math.random() > 0.62;
    const cat = isIncome
      ? incomeCategories[Math.floor(Math.random() * incomeCategories.length)]
      : expenseCategories[Math.floor(Math.random() * expenseCategories.length)];

    transactions.push({
      id:          `txn-${i + 1}`,
      date:        format(subDays(new Date(), Math.floor(Math.random() * 90)), 'yyyy-MM-dd'),
      description: isIncome ? `${cat} Payment` : `${cat} Purchase`,
      category:    cat,
      type:        isIncome ? 'income' : 'expense',
      amount:      isIncome ? randomBetween(500, 5000) : randomBetween(10, 800),
      iconName:    categoryIconNames[cat],   // string — resolved to Lucide component in UI
    });
  }

  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const mockTransactions = generateTransactions();

// Export color + icon-name maps so components can use them without re-declaring
export { categoryColors as categoryColors_, categoryIconNames as categoryIconNames_ };

/* ─── Derived data helpers ──────────────────────────────────────────── */

export const getMonthlyData = (transactions) => {
  const months = {};

  transactions.forEach((t) => {
    const month = t.date.slice(0, 7);
    if (!months[month]) months[month] = { month, income: 0, expense: 0 };
    if (t.type === 'income') months[month].income += t.amount;
    else                     months[month].expense += t.amount;
  });

  return Object.values(months)
    .sort((a, b) => a.month.localeCompare(b.month))
    .slice(-6)
    .map((m) => ({
      ...m,
      month:   format(new Date(m.month + '-01'), 'MMM yyyy'),
      income:  +m.income.toFixed(2),
      expense: +m.expense.toFixed(2),
    }));
};

export const getSpendingByCategory = (transactions) => {
  const map = {};

  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });

  return Object.entries(map)
    .map(([name, value]) => ({
      name,
      value:    +value.toFixed(2),
      color:    categoryColors[name]     || '#888',
      iconName: categoryIconNames[name]  || 'CircleDollarSign',  // Lucide icon name string
    }))
    .sort((a, b) => b.value - a.value);
};

export const getBalanceTrend = (transactions) => {
  const days = {};

  transactions.forEach((t) => {
    if (!days[t.date]) days[t.date] = 0;
    days[t.date] += t.type === 'income' ? t.amount : -t.amount;
  });

  let running = 10000;

  return Object.entries(days)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-30)
    .map(([date, delta]) => {
      running += delta;
      return {
        date:    format(new Date(date), 'MMM d'),
        balance: +running.toFixed(2),
      };
    });
};