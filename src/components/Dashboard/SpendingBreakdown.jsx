import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Sector } from 'recharts';
import { getSpendingByCategory } from '../../data/mockData';
import { PieChart as PieIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatCurrency } from '../../utils/helpers';

/* ── Much more distinctive, vibrant color palette ── */
const CATEGORY_COLORS = {
  'Shopping':      '#8b5cf6', // vivid violet
  'Utilities':     '#6366f1', // indigo
  'Rent':          '#f43f5e', // vivid rose-red
  'Food & Dining': '#f59e0b', // amber-orange
  'Transport':     '#3b82f6', // bright blue
  'Health':        '#10b981', // vivid emerald
  'Entertainment': '#ec4899', // hot pink
  'Salary':        '#28a2f5', // sky blue
  'Freelance':     '#14b8a6', // teal
  'Investment':    '#a855f7', // purple
};

const renderActiveShape = (props) => {
  const {
    cx, cy, innerRadius, outerRadius,
    startAngle, endAngle, fill,
  } = props;
  return (
    <g>
      <Sector
        cx={cx} cy={cy}
        innerRadius={innerRadius - 5}
        outerRadius={outerRadius + 10}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        opacity={0.95}
      />
      {/* outer glow ring */}
      <Sector
        cx={cx} cy={cy}
        innerRadius={outerRadius + 12}
        outerRadius={outerRadius + 16}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        opacity={0.3}
      />
    </g>
  );
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-white dark:bg-surface-dark-card border border-gray-100 dark:border-white/10 rounded-2xl px-4 py-3 shadow-xl">
      <div className="flex items-center gap-2 mb-1">
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
        <p className="text-xs font-semibold text-gray-700 dark:text-gray-200">{d.name}</p>
      </div>
      <p className="text-base font-bold" style={{ color: d.color }}>
        {formatCurrency(d.value)}
      </p>
      <p className="text-xs text-gray-400 mt-0.5">
        {((d.value / d.total) * 100).toFixed(1)}% of total
      </p>
    </div>
  );
};

export default function SpendingBreakdown() {
  const transactions = useSelector((s) => s.transactions.items);
  const rawData      = getSpendingByCategory(transactions);

  /* override colors with our vivid palette */
  const data  = rawData.map((d) => ({
    ...d,
    color: CATEGORY_COLORS[d.name] || '#94a3b8',
  }));
  const total = data.reduce((s, d) => s + d.value, 0);

  /* attach total to each entry so tooltip can show % */
  const dataWithTotal = data.map((d) => ({ ...d, total }));

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25, duration: 0.5 }}
      className="card p-6 h-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display font-bold text-gray-900 dark:text-white">
            Spending Breakdown
          </h3>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">By category</p>
        </div>
        <div className="p-2.5 bg-violet-50 dark:bg-violet-500/10 rounded-xl">
          <PieIcon size={18} className="text-violet-500" />
        </div>
      </div>

      {/* Donut chart */}
      <div className="relative" style={{ height: 220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={dataWithTotal}
              cx="50%"
              cy="50%"
              innerRadius={68}
              outerRadius={95}
              dataKey="value"
              activeIndex={activeIndex}
              activeShape={renderActiveShape}
              onMouseEnter={(_, i) => setActiveIndex(i)}
              stroke="none"
              paddingAngle={2}
            >
              {dataWithTotal.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Centre label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-xs text-gray-400 dark:text-gray-500">Total</p>
          <p className="text-xl font-display font-bold text-gray-900 dark:text-white">
            ${(total / 1000).toFixed(1)}k
          </p>
        </div>
      </div>

      {/* ── Full legend — ALL categories ── */}
      <div className="mt-4 space-y-2 max-h-52 overflow-y-auto pr-1">
        {data.map((d, i) => (
          <motion.div
            key={d.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            onMouseEnter={() => setActiveIndex(i)}
            className={`flex items-center justify-between py-1.5 px-2 rounded-xl cursor-pointer transition-all duration-200 ${
              activeIndex === i
                ? 'bg-gray-50 dark:bg-white/5'
                : 'hover:bg-gray-50 dark:hover:bg-white/3'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {/* color dot with glow */}
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{
                  background:  d.color,
                  boxShadow:   activeIndex === i ? `0 0 8px ${d.color}` : 'none',
                  transition:  'box-shadow 0.2s ease',
                }}
              />
              <span className={`text-xs truncate transition-colors duration-200 ${
                activeIndex === i
                  ? 'font-semibold text-gray-800 dark:text-gray-100'
                  : 'text-gray-500 dark:text-gray-400'
              }`}>
                {d.name}
              </span>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0 ml-2">
              {/* percentage bar */}
              <div className="w-16 h-1.5 rounded-full bg-gray-100 dark:bg-white/10 overflow-hidden hidden sm:block">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(d.value / total) * 100}%` }}
                  transition={{ delay: i * 0.05 + 0.3, duration: 0.6, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{ background: d.color }}
                />
              </div>
              <span className={`text-xs font-semibold tabular-nums ${
                activeIndex === i
                  ? 'text-gray-800 dark:text-gray-100'
                  : 'text-gray-600 dark:text-gray-300'
              }`}>
                {formatCurrency(d.value)}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

    </motion.div>
  );
}