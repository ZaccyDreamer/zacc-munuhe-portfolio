import React from 'react';
import { Award } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

export const LeadershipSection: React.FC = () => {
  const { leadership } = portfolioConfig;

  return (
    <section id="leadership" className="border-b border-parchment-300/70 py-10 dark:border-charcoal-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-parchment-300 bg-gradient-to-r from-parchment-50 to-parchment-100 p-6 dark:border-charcoal-700 dark:from-charcoal-900 dark:to-charcoal-850 sm:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-olive-600/15 text-olive-700 dark:bg-olive-400/15 dark:text-olive-400">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-bronze-500 dark:text-bronze-300">
                Leadership
              </h2>
              <p className="mt-1 font-display text-xl font-bold tracking-tight text-charcoal-900 dark:text-parchment-50 sm:text-2xl">
                {leadership.currentRole} · UNMTA <span className="font-normal text-slate-muted dark:text-slate-soft">(Current)</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
