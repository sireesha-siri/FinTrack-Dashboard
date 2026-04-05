import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTransaction, editTransaction } from '../../features/transactions/transactionsSlice';
import { X, Plus, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = [
  'Food & Dining', 'Shopping', 'Transport', 'Entertainment',
  'Health', 'Utilities', 'Salary', 'Freelance', 'Investment', 'Rent',
];

const empty = { description: '', amount: '', category: 'Food & Dining', type: 'expense', date: new Date().toISOString().split('T')[0] };

export default function TransactionForm({ editData = null, onClose }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState(editData || empty);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Description is required';
    if (!form.amount || isNaN(form.amount) || +form.amount <= 0) e.amount = 'Enter a valid amount';
    if (!form.date) e.date = 'Date is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const payload = {
      ...form,
      id: editData?.id || `txn-${Date.now()}`,
      amount: +parseFloat(form.amount).toFixed(2),
    };
    if (editData) dispatch(editTransaction(payload));
    else dispatch(addTransaction(payload));
    onClose?.();
  };

  const field = (label, key, type = 'text', placeholder = '') => (
    <div>
      <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 block">{label}</label>
      <input
        type={type}
        className={`input-field ${errors[key] ? 'border-rose-400 focus:ring-rose-400' : ''}`}
        placeholder={placeholder}
        value={form[key]}
        onChange={(e) => { setForm((f) => ({ ...f, [key]: e.target.value })); setErrors((e2) => ({ ...e2, [key]: '' })); }}
      />
      {errors[key] && <p className="text-xs text-rose-500 mt-1">{errors[key]}</p>}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose?.(); }}
    >
      <motion.div
        initial={{ scale: 0.92, y: 24 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.92, y: 24 }}
        transition={{ type: 'spring', damping: 26, stiffness: 280 }}
        className="bg-white dark:bg-surface-dark-card rounded-3xl shadow-2xl w-full max-w-md p-6 border border-gray-100 dark:border-white/10"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display font-bold text-gray-900 dark:text-white text-lg">
            {editData ? 'Edit Transaction' : 'Add Transaction'}
          </h3>
          <button onClick={onClose} className="btn-ghost p-2 rounded-xl text-gray-400">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4">
          {field('Description', 'description', 'text', 'e.g. Grocery shopping')}
          {field('Amount ($)', 'amount', 'number', '0.00')}
          {field('Date', 'date', 'date')}

          <div>
            <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 block">Type</label>
            <div className="flex gap-2">
              {['income', 'expense'].map((t) => (
                <button
                  key={t}
                  onClick={() => setForm((f) => ({ ...f, type: t }))}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold capitalize border transition-all duration-200 ${
                    form.type === t
                      ? t === 'income'
                        ? 'bg-emerald-500 text-white border-emerald-500'
                        : 'bg-rose-500 text-white border-rose-500'
                      : 'border-gray-200 dark:border-white/10 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 block">Category</label>
            <select
              className="input-field"
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            >
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 text-sm font-semibold text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 transition-all">
            Cancel
          </button>
          <button onClick={handleSubmit} className="flex-1 btn-primary flex items-center justify-center gap-2 py-2.5">
            {editData ? <Save size={15} /> : <Plus size={15} />}
            {editData ? 'Save' : 'Add'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}