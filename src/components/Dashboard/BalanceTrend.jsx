import React from 'react';
import { useSelector } from 'react-redux';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts';
import { getBalanceTrend } from '../../data/mockData';
import { TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatCurrency } from '../../utils/helpers';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-surface-dark-card border border-gray-100 dark:border-white/10 rounded-2xl px-4 py-3 shadow-xl">
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      <p className="text-base font-bold text-brand-500">
        {formatCurrency(payload[0].value)}
      </p>
    </div>
  );
};

export default function BalanceTrend() {
  const transactions = useSelector((s) => s.transactions.items);
  const data = getBalanceTrend(transactions);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="card p-6 flex flex-col flex-1 h-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-display font-bold text-gray-900 dark:text-white">
            Balance Trend
          </h3>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Last 30 days</p>
        </div>
        <div className="p-2.5 bg-brand-50 dark:bg-brand-500/10 rounded-xl">
          <TrendingUp size={18} className="text-brand-500" />
        </div>
      </div>

      {/* Chart — flex-1 so it fills remaining height */}
      <div className="flex-1 min-h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#28a2f5" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#28a2f5" stopOpacity={0}    />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(100,116,139,0.1)"
              vertical={false}
            />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              width={48}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="#28a2f5"
              strokeWidth={2.5}
              fill="url(#balanceGrad)"
              dot={false}
              activeDot={{ r: 5, fill: '#28a2f5', stroke: '#fff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}