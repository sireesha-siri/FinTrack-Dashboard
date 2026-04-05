import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, ArrowLeftRight, Lightbulb, X, TrendingUp } from 'lucide-react';
import RoleToggle from '../common/RoleToggle';

const navItems = [
  { to: '/',             icon: LayoutDashboard, label: 'Dashboard'    },
  { to: '/transactions', icon: ArrowLeftRight,  label: 'Transactions' },
  { to: '/insights',     icon: Lightbulb,       label: 'Insights'     },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Desktop sidebar — always visible on md+ */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full w-72 flex-col bg-white dark:bg-surface-dark-card border-r border-gray-100 dark:border-surface-dark-border z-30 transition-colors duration-300">
        <SidebarContent onClose={onClose} />
      </aside>

      {/* Mobile sidebar — slides in from left */}
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed left-0 top-0 h-full w-72 flex flex-col bg-white dark:bg-surface-dark-card border-r border-gray-100 dark:border-surface-dark-border z-30 md:hidden"
          >
            <SidebarContent onClose={onClose} />
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}

function SidebarContent({ onClose }) {
  return (
    <div className="flex flex-col h-full p-6">

      {/* Logo */}
      <div className="flex items-center justify-between mb-10">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-glow-blue pulse-glow-blue">
            <TrendingUp size={18} className="text-white" />
          </div>
          <span className="font-display text-xl font-bold text-gray-900 dark:text-white tracking-tight">
            Fin<span className="text-brand-500">Track</span>
          </span>
        </Link>

        {/* Close button — mobile only */}
        <button onClick={onClose} className="md:hidden btn-ghost p-2 rounded-xl text-gray-400">
          <X size={18} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={onClose}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'nav-link-active' : 'nav-link-inactive'}`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`p-1.5 rounded-lg transition-colors duration-200 ${
                    isActive ? 'bg-brand-500/15 dark:bg-brand-400/15' : ''
                  }`}
                >
                  <Icon size={17} />
                </span>

                {label}

                {/* Active indicator dot */}
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-500 dark:bg-brand-400"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Role Toggle — pinned to bottom */}
      <div className="mt-auto pt-6 border-t border-gray-100 dark:border-white/5">
        <RoleToggle />
      </div>

    </div>
  );
}