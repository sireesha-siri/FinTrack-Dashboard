import React from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts';
import {
  Trophy, AlertTriangle, TrendingUp, TrendingDown,
  Flame, Target, ArrowUpRight, ArrowDownRight,
} from 'lucide-react';
import { getSpendingByCategory, getMonthlyData } from '../../data/mockData';
import { getSummary, formatCurrency } from '../../utils/helpers';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-surface-dark-card border border-gray-100 dark:border-white/10 rounded-2xl px-4 py-3 shadow-xl">
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="text-sm font-bold" style={{ color: p.color }}>
          ${p.value?.toLocaleString()}
        </p>
      ))}
    </div>
  );
};

/* sweep color per card passed via CSS var */
const insightSweepColors = ['#f59e0b', '#10b981', '#28a2f5', '#8b5cf6'];

export default function InsightsPanel() {
  const transactions = useSelector((s) => s.transactions.items);
  const spending  = getSpendingByCategory(transactions);
  const monthly   = getMonthlyData(transactions);
  const { income, expense, balance } = getSummary(transactions);

  const topCategory = spending[0];
  const savingsRate = income > 0
    ? ((income - expense) / income * 100).toFixed(1)
    : 0;

  const lastTwo    = monthly.slice(-2);
  const prevMonth  = lastTwo[0];
  const currMonth  = lastTwo[1];

  const expenseDelta = currMonth && prevMonth && prevMonth.expense > 0
    ? (((currMonth.expense - prevMonth.expense) / prevMonth.expense) * 100).toFixed(1)
    : null;
  const incomeDelta = currMonth && prevMonth && prevMonth.income > 0
    ? (((currMonth.income - prevMonth.income) / prevMonth.income) * 100).toFixed(1)
    : null;

  const radarData = spending.slice(0, 6).map((d) => ({
    subject: d.name.split(' ')[0],
    amount:  d.value,
    fullName: d.name,
  }));

  const insights = [
    {
      icon: Trophy,
      color:   'text-amber-500',
      bg:      'bg-amber-50 dark:bg-amber-500/15',
      title:   'Top Spending Category',
      value:   topCategory?.name || '—',
      sub:     topCategory ? formatCurrency(topCategory.value) + ' spent' : 'No data',
    },
    {
      icon:  parseFloat(savingsRate) >= 20 ? TrendingUp : AlertTriangle,
      color: parseFloat(savingsRate) >= 20 ? 'text-emerald-500' : 'text-rose-500',
      bg:    parseFloat(savingsRate) >= 20
        ? 'bg-emerald-50 dark:bg-emerald-500/15'
        : 'bg-rose-50 dark:bg-rose-500/15',
      title: 'Savings Rate',
      value: `${savingsRate}%`,
      sub:   parseFloat(savingsRate) >= 20 ? 'Great job! Above 20%' : 'Try to save more',
    },
    {
      icon:  Flame,
      color: 'text-brand-500',
      bg:    'bg-brand-50 dark:bg-brand-500/15',
      title: 'Net Balance',
      value: formatCurrency(balance),
      sub:   balance >= 0 ? 'Positive cash flow' : 'Spending exceeds income',
    },
    {
      icon:  Target,
      color: 'text-violet-500',
      bg:    'bg-violet-50 dark:bg-violet-500/15',
      title: 'Total Transactions',
      value: transactions.length,
      sub:   `${transactions.filter(t => t.type === 'income').length} income · ${transactions.filter(t => t.type === 'expense').length} expenses`,
    },
  ];

  return (
    <div className="space-y-6">

      {/* ── Insight summary cards with border-sweep ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {insights.map((ins, i) => {
          const Icon = ins.icon;
          return (
            <motion.div
              key={ins.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="insight-card p-5 flex flex-col gap-3"
              style={{ '--sweep-color': insightSweepColors[i] }}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${ins.bg} flex-shrink-0`}>
                <Icon size={19} className={ins.color} />
              </div>
              <div>
                <p className="text-xs text-gray-400 dark:text-gray-500 mb-0.5">{ins.title}</p>
                <p className="text-xl font-display font-bold text-gray-900 dark:text-white leading-tight">
                  {ins.value}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{ins.sub}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ── Line Chart + Radar ── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">

        {/* Line chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card p-6 xl:col-span-3"
        >
          <h3 className="font-display font-bold text-gray-900 dark:text-white mb-1">
            Income vs Expense Trend
          </h3>
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-5">
            Monthly comparison over time
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.1)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false} tickLine={false}
                tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                width={44}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="income"  stroke="#10b981" strokeWidth={2.5}
                dot={{ r: 4, fill: '#10b981' }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="expense" stroke="#f43f5e" strokeWidth={2.5}
                dot={{ r: 4, fill: '#f43f5e' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>

          {/* Legend */}
          <div className="flex items-center gap-4 mt-3 justify-center">
            {[['#10b981','Income'],['#f43f5e','Expenses']].map(([color, label]) => (
              <div key={label} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ background: color }} />
                <span className="text-xs text-gray-500 dark:text-gray-400">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Radar chart — with labels & legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
          className="card p-6 xl:col-span-2"
        >
          <h3 className="font-display font-bold text-gray-900 dark:text-white mb-1">
            Spending Radar
          </h3>
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-1">
            Visualizes how much you spend across top categories — larger area = more spending
          </p>

          <ResponsiveContainer width="100%" height={210}>
            <RadarChart data={radarData} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
              <PolarGrid stroke="rgba(100,116,139,0.2)" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fontSize: 11, fill: '#64748b', fontFamily: 'DM Sans' }}
              />
              <PolarRadiusAxis
                angle={90}
                tick={{ fontSize: 9, fill: '#94a3b8' }}
                tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`}
                tickCount={4}
              />
              <Radar
                dataKey="amount"
                stroke="#28a2f5"
                fill="#28a2f5"
                fillOpacity={0.25}
                strokeWidth={2}
                dot={{ r: 3, fill: '#28a2f5' }}
              />
            </RadarChart>
          </ResponsiveContainer>

          {/* Radar legend */}
          <div className="mt-1 space-y-1.5">
            {radarData.slice(0, 4).map((d) => (
              <div key={d.subject} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-brand-400" />
                  <span className="text-gray-500 dark:text-gray-400">{d.fullName}</span>
                </div>
                <span className="font-semibold text-gray-700 dark:text-gray-200">
                  {formatCurrency(d.amount)}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Month-over-Month ── */}
      {currMonth && prevMonth && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="card p-6"
        >
          <h3 className="font-display font-bold text-gray-900 dark:text-white mb-4">
            Month-over-Month Comparison
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                label: 'Income Change',
                delta: incomeDelta,
                curr:  currMonth.income,
                prev:  prevMonth.income,
                isIncome: true,
              },
              {
                label: 'Expense Change',
                delta: expenseDelta,
                curr:  currMonth.expense,
                prev:  prevMonth.expense,
                isIncome: false,
              },
            ].map((m) => {
              if (m.delta === null) return null;
              const up  = parseFloat(m.delta) >= 0;
              const Icon = up ? ArrowUpRight : ArrowDownRight;
              // income up = good, expense down = good
              const good = m.isIncome ? up : !up;

              return (
                <motion.div
                  key={m.label}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  className={`flex items-center gap-4 p-5 rounded-2xl border transition-all duration-200 ${
                    good
                      ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-100 dark:border-emerald-500/20'
                      : 'bg-rose-50    dark:bg-rose-500/10    border-rose-100    dark:border-rose-500/20'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    good
                      ? 'bg-emerald-100 dark:bg-emerald-500/20'
                      : 'bg-rose-100    dark:bg-rose-500/20'
                  }`}>
                    <Icon size={22} className={good ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-0.5">
                      {m.label}
                    </p>
                    <p className={`text-2xl font-display font-bold leading-tight ${
                      good ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                    }`}>
                      {up ? '+' : ''}{m.delta}%
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {formatCurrency(m.prev)} → {formatCurrency(m.curr)}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}

    </div>
  );
}