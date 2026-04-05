import React from 'react';
import { useSelector } from 'react-redux';
import { Menu, Bell, Search } from 'lucide-react';
import ThemeToggle from '../common/ThemeToggle';
import { useLocation } from 'react-router-dom';

const pageTitles = {
  '/': 'Dashboard',
  '/transactions': 'Transactions',
  '/insights': 'Insights',
};

export default function Topbar({ onMenuClick }) {
  const location = useLocation();
  const role = useSelector((s) => s.role.current);
  const title = pageTitles[location.pathname] || 'FinVue';

  return (
    <header className="sticky top-0 z-10 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-md border-b border-gray-100 dark:border-surface-dark-border px-4 md:px-8 py-4 flex items-center gap-4 transition-colors duration-300">
      <button
        onClick={onMenuClick}
        className="md:hidden btn-ghost p-2 rounded-xl"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      <div className="flex-1">
        <h1 className="font-display text-xl font-bold text-gray-900 dark:text-white">{title}</h1>
        <p className="text-xs text-gray-400 dark:text-gray-500 hidden sm:block">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <ThemeToggle />

        <button className="btn-ghost p-2.5 rounded-xl relative">
          <Bell size={18} className="text-gray-500 dark:text-gray-400" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-500 rounded-full" />
        </button>

        <div className="flex items-center gap-2 pl-3 ml-1 border-l border-gray-100 dark:border-white/10">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-400 to-brand-700 flex items-center justify-center text-white text-xs font-bold shadow-glow-blue">
            {role === 'admin' ? 'A' : 'V'}
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-gray-700 dark:text-gray-200 capitalize">{role}</p>
            <p className="text-[10px] text-gray-400">
              {role === 'admin' ? 'Full Access' : 'Read Only'}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}