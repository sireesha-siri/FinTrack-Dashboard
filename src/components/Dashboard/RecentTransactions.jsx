import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Utensils, ShoppingBag, Car, Film, Heart, Zap,
  Briefcase, Code2, TrendingUp, Home, ArrowRight,
} from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/helpers';

const catIcons = {
  'Food & Dining': Utensils,
  'Shopping':      ShoppingBag,
  'Transport':     Car,
  'Entertainment': Film,
  'Health':        Heart,
  'Utilities':     Zap,
  'Salary':        Briefcase,
  'Freelance':     Code2,
  'Investment':    TrendingUp,
  'Rent':          Home,
};

/* Readable in both dark and light */
const catColors = {
  'Food & Dining': 'bg-amber-100   dark:bg-amber-500/20   text-amber-700   dark:text-amber-300',
  'Shopping':      'bg-violet-100  dark:bg-violet-500/20  text-violet-700  dark:text-violet-300',
  'Transport':     'bg-blue-100    dark:bg-blue-500/20    text-blue-700    dark:text-blue-300',
  'Entertainment': 'bg-pink-100    dark:bg-pink-500/20    text-pink-700    dark:text-pink-300',
  'Health':        'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300',
  'Utilities':     'bg-indigo-100  dark:bg-indigo-500/20  text-indigo-700  dark:text-indigo-300',
  'Salary':        'bg-sky-100     dark:bg-sky-500/20     text-sky-700     dark:text-sky-300',
  'Freelance':     'bg-teal-100    dark:bg-teal-500/20    text-teal-700    dark:text-teal-300',
  'Investment':    'bg-cyan-100    dark:bg-cyan-500/20    text-cyan-700    dark:text-cyan-300',
  'Rent':          'bg-rose-100    dark:bg-rose-500/20    text-rose-700    dark:text-rose-300',
};

export default function RecentTransactions() {
  const transactions = useSelector((s) => s.transactions.items);
  const recent = transactions.slice(0, 6);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.5 }}
      className="card p-6"
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-display font-bold text-gray-900 dark:text-white">
            Recent Transactions
          </h3>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Last 6 entries</p>
        </div>
        <Link
          to="/transactions"
          className="flex items-center gap-1 text-xs text-brand-500 hover:text-brand-600 font-semibold transition-colors"
        >
          View all <ArrowRight size={13} />
        </Link>
      </div>

      <div className="space-y-1">
        {recent.length === 0 ? (
          <div className="text-center py-8 text-gray-400 text-sm">No transactions yet</div>
        ) : (
          recent.map((t, i) => {
            const Icon       = catIcons[t.category]  || Briefcase;
            const colorClass = catColors[t.category] || 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300';

            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="recent-txn-item"
              >
                {/* Icon */}
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                  <Icon size={16} />
                </div>

                {/* Description + date */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate">
                    {t.description}
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500">{formatDate(t.date)}</p>
                </div>

                {/* Amount + category badge */}
                <div className="text-right flex-shrink-0">
                  <p className={`text-sm font-bold ${
                    t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                  }`}>
                    {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                  </p>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full mt-0.5 inline-block ${
                    t.type === 'income'
                      ? 'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'bg-rose-100    dark:bg-rose-500/15    text-rose-700    dark:text-rose-300'
                  }`}>
                    {t.category}
                  </span>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </motion.div>
  );
}