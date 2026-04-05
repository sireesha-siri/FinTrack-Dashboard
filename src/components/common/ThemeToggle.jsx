import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../../features/theme/themeSlice';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ThemeToggle() {
  const dispatch = useDispatch();
  const dark = useSelector((s) => s.theme.dark);

  return (
    <button
      onClick={() => dispatch(toggleTheme())}
      className="relative w-14 h-7 rounded-full bg-gray-200 dark:bg-white/10 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-brand-400"
      aria-label="Toggle theme"
    >
      <motion.div
        className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white dark:bg-brand-400 shadow flex items-center justify-center"
        animate={{ x: dark ? 28 : 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      >
        {dark ? (
          <Moon size={11} className="text-brand-900" />
        ) : (
          <Sun size={11} className="text-yellow-500" />
        )}
      </motion.div>
    </button>
  );
}