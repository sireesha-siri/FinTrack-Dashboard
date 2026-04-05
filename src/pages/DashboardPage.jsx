import React from 'react';
import SummaryCards from '../components/Dashboard/SummaryCards';
import BalanceTrend from '../components/Dashboard/BalanceTrend';
import SpendingBreakdown from '../components/Dashboard/SpendingBreakdown';
import MonthlyBarChart from '../components/Dashboard/MonthlyBarChart';
import RecentTransactions from '../components/Dashboard/RecentTransactions';

export default function DashboardPage() {
  return (
    <div className="space-y-6">

      {/* ── Row 1: Summary Cards ── */}
      <SummaryCards />

      {/* ── Row 2: Balance Trend + Spending Breakdown — equal height ── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4 items-stretch">
        <div className="xl:col-span-3 flex flex-col">
          <BalanceTrend />
        </div>
        <div className="xl:col-span-2 flex flex-col">
          <SpendingBreakdown />
        </div>
      </div>

      {/* ── Row 3: Monthly Bar Chart + Recent Transactions — equal height ── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4 items-stretch">
        <div className="xl:col-span-2 flex flex-col">
          <MonthlyBarChart />
        </div>
        <div className="xl:col-span-3 flex flex-col">
          <RecentTransactions />
        </div>
      </div>

    </div>
  );
}