import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  deleteTransaction,
  setFilter,
  resetFilters,
  selectFilteredTransactions,
} from '../../features/transactions/transactionsSlice';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Filter, Plus, Pencil, Trash2,
  Utensils, ShoppingBag, Car, Film, Heart, Zap,
  Briefcase, Code2, TrendingUp, Home, Download,
  SlidersHorizontal, X,
} from 'lucide-react';
import TransactionForm from './TransactionForm';
import { formatCurrency, formatDate, getUniqueCategories } from '../../utils/helpers';
import { useExport } from '../../hooks/useExport';

/* ── Icon map ── */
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

/* ── Color map — readable in dark AND light ── */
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

export default function TransactionList() {
  const dispatch       = useDispatch();
  const role           = useSelector((s) => s.role.current);
  const filters        = useSelector((s) => s.transactions.filters);
  const filtered       = useSelector(selectFilteredTransactions);
  const allTransactions = useSelector((s) => s.transactions.items);
  const categories     = getUniqueCategories(allTransactions);

  const [showForm,    setShowForm]    = useState(false);
  const [editData,    setEditData]    = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const { exportCSV, exportJSON } = useExport(filtered);
  const isAdmin = role === 'admin';

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) dispatch(deleteTransaction(id));
  };

  const handleEdit = (t) => {
    setEditData(t);
    setShowForm(true);
  };

  return (
    <div className="space-y-4">

      {/* ── Controls bar ── */}
      <div className="card p-4 flex flex-wrap gap-3 items-center">

        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="input-field pl-10"
            placeholder="Search transactions..."
            value={filters.search}
            onChange={(e) => dispatch(setFilter({ search: e.target.value }))}
          />
        </div>

        {/* Filter toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all duration-200 ${
            showFilters
              ? 'bg-brand-500 text-white border-brand-500'
              : 'border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5'
          }`}
        >
          <SlidersHorizontal size={15} />
          Filters
        </button>

        {/* Sort */}
        <select
          className="input-field w-auto text-sm"
          value={`${filters.sortBy}-${filters.sortOrder}`}
          onChange={(e) => {
            const [sortBy, sortOrder] = e.target.value.split('-');
            dispatch(setFilter({ sortBy, sortOrder }));
          }}
        >
          <option value="date-desc">Date (Newest)</option>
          <option value="date-asc">Date (Oldest)</option>
          <option value="amount-desc">Amount (High)</option>
          <option value="amount-asc">Amount (Low)</option>
        </select>

        {/* Export + Add */}
        <div className="flex gap-2 ml-auto">
          <button
            onClick={exportCSV}
            className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 transition-all"
          >
            <Download size={13} /> CSV
          </button>
          <button
            onClick={exportJSON}
            className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 transition-all"
          >
            <Download size={13} /> JSON
          </button>
          {isAdmin && (
            <button
              onClick={() => { setEditData(null); setShowForm(true); }}
              className="btn-primary flex items-center gap-1.5 text-sm px-4"
            >
              <Plus size={15} /> Add
            </button>
          )}
        </div>
      </div>

      {/* ── Expandable filter panel ── */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="card p-4 overflow-hidden"
          >
            <div className="flex flex-wrap gap-4 items-end">

              {/* Type filter */}
              <div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5">
                  Type
                </p>
                <div className="flex gap-2">
                  {['all', 'income', 'expense'].map((t) => (
                    <button
                      key={t}
                      onClick={() => dispatch(setFilter({ type: t }))}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all duration-200 ${
                        filters.type === t
                          ? 'bg-brand-500 text-white shadow-sm'
                          : 'border border-gray-200 dark:border-white/10 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category filter */}
              <div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5">
                  Category
                </p>
                <select
                  className="input-field w-auto text-xs"
                  value={filters.category}
                  onChange={(e) => dispatch(setFilter({ category: e.target.value }))}
                >
                  <option value="all">All Categories</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Reset */}
              <button
                onClick={() => dispatch(resetFilters())}
                className="ml-auto flex items-center gap-1.5 text-xs text-gray-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors"
              >
                <X size={13} /> Reset filters
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Table ── */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">

            {/* Head */}
            <thead>
              <tr className="border-b border-gray-100 dark:border-white/5">
                {[
                  'Description',
                  'Category',
                  'Date',
                  'Type',
                  'Amount',
                  ...(isAdmin ? ['Actions'] : []),
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left px-5 py-4 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              <AnimatePresence>
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={isAdmin ? 6 : 5}
                      className="text-center py-16 text-gray-400 dark:text-gray-500 text-sm"
                    >
                      <Filter size={32} className="mx-auto mb-3 opacity-30" />
                      No transactions found
                    </td>
                  </tr>
                ) : (
                  filtered.map((t, i) => {
                    const Icon       = catIcons[t.category] || Briefcase;
                    const colorClass = catColors[t.category] || 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300';

                    return (
                      <motion.tr
                        key={t.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ delay: Math.min(i * 0.03, 0.3) }}
                        /* ── hover: visible in both light and dark ── */
                        className="border-b border-gray-50 dark:border-white/3 group transition-colors duration-200 hover:bg-brand-50 dark:hover:bg-brand-500/10"
                      >
                        {/* Description */}
                        <td className="px-5 py-3.5">
                          <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
                            {t.description}
                          </p>
                        </td>

                        {/* Category chip */}
                        <td className="px-5 py-3.5">
                          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${colorClass}`}>
                            <Icon size={12} />
                            {t.category}
                          </div>
                        </td>

                        {/* Date */}
                        <td className="px-5 py-3.5 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                          {formatDate(t.date)}
                        </td>

                        {/* Type badge */}
                        <td className="px-5 py-3.5">
                          <span className={`badge ${t.type === 'income' ? 'badge-income' : 'badge-expense'}`}>
                            {t.type}
                          </span>
                        </td>

                        {/* Amount */}
                        <td className="px-5 py-3.5">
                          <span className={`text-sm font-bold ${
                            t.type === 'income'
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-rose-600 dark:text-rose-400'
                          }`}>
                            {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                          </span>
                        </td>

                        {/* Admin actions */}
                        {isAdmin && (
                          <td className="px-5 py-3.5">
                            <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                              <button
                                onClick={() => handleEdit(t)}
                                className="p-2 rounded-lg bg-transparent hover:bg-brand-100 dark:hover:bg-brand-500/15 text-brand-500 dark:text-brand-400 transition-colors"
                                title="Edit"
                              >
                                <Pencil size={14} />
                              </button>
                              <button
                                onClick={() => handleDelete(t.id)}
                                className="p-2 rounded-lg bg-transparent hover:bg-rose-100 dark:hover:bg-rose-500/15 text-rose-500 dark:text-rose-400 transition-colors"
                                title="Delete"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        )}
                      </motion.tr>
                    );
                  })
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Footer summary */}
        {filtered.length > 0 && (
          <div className="px-5 py-3 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
            <p className="text-xs text-gray-400">
              Showing{' '}
              <span className="font-semibold text-gray-600 dark:text-gray-300">
                {filtered.length}
              </span>{' '}
              transaction{filtered.length !== 1 ? 's' : ''}
            </p>
            <p className="text-xs text-gray-400">
              Net:{' '}
              <span className={`font-bold ${
                filtered.reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0) >= 0
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}>
                {formatCurrency(
                  Math.abs(
                    filtered.reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0)
                  )
                )}
              </span>
            </p>
          </div>
        )}
      </div>

      {/* ── Add / Edit modal ── */}
      <AnimatePresence>
        {showForm && (
          <TransactionForm
            editData={editData}
            onClose={() => { setShowForm(false); setEditData(null); }}
          />
        )}
      </AnimatePresence>

    </div>
  );
}