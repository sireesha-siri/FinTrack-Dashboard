import React from 'react';
import InsightsPanel from '../components/Insights/InsightsPanel';

export default function InsightsPage() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">Insights</h2>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
          Smart observations and spending patterns from your data
        </p>
      </div>
      <InsightsPanel />
    </div>
  );
}