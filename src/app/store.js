import { configureStore } from '@reduxjs/toolkit';
import transactionsReducer from '../features/transactions/transactionsSlice';
import themeReducer from '../features/theme/themeSlice';
import roleReducer from '../features/role/roleSlice';

const loadState = () => {
  try {
    const serialized = localStorage.getItem('finvue-state');
    return serialized ? JSON.parse(serialized) : undefined;
  } catch {
    return undefined;
  }
};

const saveState = (state) => {
  try {
    localStorage.setItem('finvue-state', JSON.stringify(state));
  } catch {}
};

export const store = configureStore({
  reducer: {
    transactions: transactionsReducer,
    theme: themeReducer,
    role: roleReducer,
  },
  preloadedState: loadState(),
});

store.subscribe(() => {
  saveState({
    transactions: store.getState().transactions,
    theme: store.getState().theme,
    role: store.getState().role,
  });
});