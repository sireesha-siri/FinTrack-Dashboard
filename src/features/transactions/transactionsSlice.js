import { createSlice } from '@reduxjs/toolkit';
import { mockTransactions } from '../../data/mockData';

const initialState = {
  items: mockTransactions,
  filters: {
    search: '',
    type: 'all',
    category: 'all',
    sortBy: 'date',
    sortOrder: 'desc',
  },
};

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    addTransaction(state, action) {
      state.items.unshift(action.payload);
    },
    editTransaction(state, action) {
      const idx = state.items.findIndex((t) => t.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
    },
    deleteTransaction(state, action) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    setFilter(state, action) {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters(state) {
      state.filters = initialState.filters;
    },
  },
});

export const { addTransaction, editTransaction, deleteTransaction, setFilter, resetFilters } = transactionsSlice.actions;

export const selectFilteredTransactions = (state) => {
  const { items, filters } = state.transactions;
  let result = [...items];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }

  if (filters.type !== 'all') result = result.filter((t) => t.type === filters.type);
  if (filters.category !== 'all') result = result.filter((t) => t.category === filters.category);

  result.sort((a, b) => {
    if (filters.sortBy === 'date') {
      return filters.sortOrder === 'desc'
        ? new Date(b.date) - new Date(a.date)
        : new Date(a.date) - new Date(b.date);
    }
    if (filters.sortBy === 'amount') {
      return filters.sortOrder === 'desc' ? b.amount - a.amount : a.amount - b.amount;
    }
    return 0;
  });

  return result;
};

export default transactionsSlice.reducer;