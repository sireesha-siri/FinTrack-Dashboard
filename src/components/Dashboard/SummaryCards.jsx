import React from 'react';
import { useSelector } from 'react-redux';
import { Wallet, TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import { getSummary } from '../../utils/helpers';
import CountUp from '../common/CountUp';

const cards = [
  {
    key: 'balance',
    label: 'Total Balance',
    icon: Wallet,
    bg: 'bg-gradient-to-br from-brand-400 to-brand-700',
    glowClass: 'glow-blue',
    lightGlow: 'light-glow-blue',
    tag: 'Total',
  },
  {
    key: 'income',
    label: 'Total Income',
    icon: TrendingUp,
    bg: 'bg-gradient-to-br from-emerald-400 to-emerald-600',
    glowClass: 'glow-green',
    lightGlow: 'light-glow-green',
    tag: 'Total',
  },
  {
    key: 'expense',
    label: 'Total Expenses',
    icon: TrendingDown,
    bg: 'bg-gradient-to-br from-rose-400 to-rose-600',
    glowClass: 'glow-rose',
    lightGlow: 'light-glow-rose',
    tag: 'Total',
  },
  {
    key: 'savingsRate',
    label: 'Savings Rate',
    icon: Activity,
    bg: 'bg-gradient-to-br from-violet-500 to-purple-700',
    glowClass: 'glow-purple',
    lightGlow: 'light-glow-purple',
    tag: 'Rate',
  },
];

export default function SummaryCards() {
  const transactions = useSelector((s) => s.transactions.items);
  const dark = useSelector((s) => s.theme.dark);
  const { balance, income, expense } = getSummary(transactions);
  const savingsRate = income > 0 ? (((income - expense) / income) * 100).toFixed(1) : 0;
  const values = { balance, income, expense, savingsRate };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card, i) => {
        const Icon = card.icon;
        const val = values[card.key];
        const isSavings = card.key === 'savingsRate';

        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.5, ease: 'easeOut' }}
            className={`summary-card ${card.bg} ${card.glowClass} ${!dark ? card.lightGlow : ''} p-6 cursor-default`}
          >
            {/* Decorative circles */}
            <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-white/10" />
            <div className="absolute -right-2 -bottom-6 w-20 h-20 rounded-full bg-white/5" />

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="p-2.5 bg-white/20 rounded-xl backdrop-blur-sm">
                  <Icon size={20} className="text-white" />
                </div>
                <span className="text-xs font-semibold px-2 py-1 rounded-lg bg-white/20 text-white/90">
                  {card.tag}
                </span>
              </div>

              <p className="text-white/75 text-sm font-medium mb-1">{card.label}</p>
              <p className="text-2xl font-display font-bold text-white">
                {isSavings
                  ? <CountUp end={parseFloat(val)} suffix="%" decimals={1} />
                  : <><span>$</span><CountUp end={val} decimals={2} /></>
                }
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}