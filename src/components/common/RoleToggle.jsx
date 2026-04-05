import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setRole } from '../../features/role/roleSlice';
import { ShieldCheck, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RoleToggle() {
  const dispatch = useDispatch();
  const role = useSelector((s) => s.role.current);

  return (
    <div>
      <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3 px-1">
        Role
      </p>
      <div className="flex gap-2">
        {['viewer', 'admin'].map((r) => {
          const active = role === r;
          const Icon = r === 'admin' ? ShieldCheck : Eye;
          return (
            <motion.button
              key={r}
              whileTap={{ scale: 0.95 }}
              onClick={() => dispatch(setRole(r))}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all duration-200 border ${
                active
                  ? 'bg-brand-500 text-white border-brand-500 shadow-glow-blue'
                  : 'bg-transparent border-gray-200 dark:border-white/10 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5'
              }`}
            >
              <Icon size={13} />
              <span className="capitalize">{r}</span>
            </motion.button>
          );
        })}
      </div>
      <p className="text-[10px] text-gray-400 dark:text-gray-600 text-center mt-2">
        {role === 'admin' ? 'Can add & edit transactions' : 'View only mode'}
      </p>
    </div>
  );
}