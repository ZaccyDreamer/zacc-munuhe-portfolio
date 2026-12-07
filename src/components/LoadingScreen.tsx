import React from 'react';
import { motion } from 'framer-motion';
import { BrandMark } from './BrandMark';

export const LoadingScreen: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white dark:bg-charcoal-950"
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="flex flex-col items-center gap-4"
      >
        <BrandMark size={84} />
        <div className="flex flex-col items-center gap-1">
          <span className="font-display text-sm font-semibold tracking-[0.26em] text-charcoal-900 dark:text-parchment-100">
            ZACC MUNUHE
          </span>
          <span className="font-mono text-[11px] text-slate-muted dark:text-slate-soft">
            BUILD · INNOVATE · INSPIRE
          </span>
        </div>
        <div className="h-[2px] w-40 overflow-hidden rounded-full bg-neutral-200 dark:bg-charcoal-800">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ repeat: Infinity, duration: 0.9, ease: 'easeInOut' }}
            className="h-full w-1/2 bg-bronze-400"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};
