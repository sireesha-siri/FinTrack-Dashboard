import React from 'react';
import TransactionList from '../components/Transactions/TransactionList';

export default function TransactionsPage() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">All Transactions</h2>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
          Search, filter, sort, and manage your financial records
        </p>
      </div>
      <TransactionList />
    </div>
  );
}