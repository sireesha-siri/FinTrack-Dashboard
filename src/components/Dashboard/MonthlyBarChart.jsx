import React from 'react';
import { useSelector } from 'react-redux';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { getMonthlyData } from '../../data/mockData';
import { BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-surface-dark-card border border-gray-100 dark:border-white/10 rounded-2xl px-4 py-3 shadow-xl min-w-[150px]">
      <p className="text-xs text-gray-400 mb-2">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
          <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">{p.name}</span>
          <span className="text-xs font-bold text-gray-800 dark:text-white ml-auto">
            ${p.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
};

export default function MonthlyBarChart() {
  const transactions = useSelector((s) => s.transactions.items);
  const data = getMonthlyData(transactions);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="card p-6 flex flex-col flex-1 h-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-display font-bold text-gray-900 dark:text-white">
            Monthly Overview
          </h3>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
            Income vs Expenses
          </p>
        </div>
        <div className="p-2.5 bg-emerald-50 dark:bg-emerald-500/10 rounded-xl">
          <BarChart2 size={18} className="text-emerald-500" />
        </div>
      </div>

      {/* Chart */}
      <div className="flex-1 min-h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            barCategoryGap="30%"
            barGap={4}
            margin={{ top: 4, right: 4, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#10b981" stopOpacity={1}   />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0.6} />
              </linearGradient>
              <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#f43f5e" stopOpacity={1}   />
                <stop offset="100%" stopColor="#f43f5e" stopOpacity={0.6} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(100,116,139,0.1)"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              width={44}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: 'rgba(100,116,139,0.06)' }}
            />
            <Bar dataKey="income"  fill="url(#incomeGrad)"  radius={[6, 6, 0, 0]} />
            <Bar dataKey="expense" fill="url(#expenseGrad)" radius={[6, 6, 0, 0]} />
            <Legend
              wrapperStyle={{ fontSize: 12, paddingTop: 16 }}
              formatter={(v) => (
                <span className="text-gray-500 dark:text-gray-400 capitalize">{v}</span>
              )}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}