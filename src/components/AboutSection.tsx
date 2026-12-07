import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Cpu, GraduationCap, Layers, Target } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

export const AboutSection: React.FC = () => {
  const [activePillar, setActivePillar] = useState(portfolioConfig.about.pillars[0].id);
  const [activeStackTab, setActiveStackTab] = useState(0);

  const selectedPillar =
    portfolioConfig.about.pillars.find((p) => p.id === activePillar) ||
    portfolioConfig.about.pillars[0];

  return (
    <section id="about" className="border-b border-parchment-300/70 py-14 dark:border-charcoal-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-bronze-500 dark:text-bronze-300">
              01 // Profile &amp; Engineering Philosophy
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-charcoal-900 sm:text-3xl dark:text-parchment-50">
              About Me
            </h2>
          </div>
          <p className="max-w-xl text-sm text-slate-muted dark:text-slate-soft">
            {portfolioConfig.about.summary}
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Compact Interactive Pillar Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
            className="rounded-xl border border-parchment-300 bg-parchment-50 p-5 lg:col-span-7 dark:border-charcoal-700 dark:bg-charcoal-900"
          >
            <div className="flex flex-wrap gap-2 border-b border-parchment-200 pb-4 dark:border-charcoal-800">
              {portfolioConfig.about.pillars.map((pillar, idx) => {
                const isSelected = pillar.id === activePillar;
                const Icon = idx === 0 ? GraduationCap : idx === 1 ? Cpu : Target;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillar(pillar.id)}
                    className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                      isSelected
                        ? 'bg-olive-600 text-parchment-50 dark:bg-olive-500 dark:text-charcoal-950'
                        : 'border border-parchment-300 bg-parchment-100 text-charcoal-800 hover:border-bronze-400 dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-parchment-200'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {pillar.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-5">
              <h3 className="font-display text-lg font-semibold text-charcoal-900 dark:text-parchment-50">
                {selectedPillar.title}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {selectedPillar.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal-800 dark:text-parchment-200">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-parchment-200 pt-4 dark:border-charcoal-800">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-muted dark:text-slate-soft">
                Core Technical Interests
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {portfolioConfig.about.technicalInterests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-md border border-parchment-300/80 bg-parchment-100 px-2.5 py-1 text-xs text-charcoal-800 dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-parchment-200"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Compact Technical Matrix & Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="flex flex-col justify-between gap-5 rounded-xl border border-parchment-300 bg-parchment-50 p-5 lg:col-span-5 dark:border-charcoal-700 dark:bg-charcoal-900"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-bronze-400" />
                  <h3 className="font-display text-base font-semibold text-charcoal-900 dark:text-parchment-50">
                    Engineering Stack
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-slate-muted dark:text-slate-soft">
                  EXPLORE → BUILD → TEST
                </span>
              </div>

              <div className="mt-3 flex gap-1.5">
                {portfolioConfig.about.stackGroups.map((group, index) => (
                  <button
                    key={group.group}
                    type="button"
                    onClick={() => setActiveStackTab(index)}
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      activeStackTab === index
                        ? 'bg-bronze-400/20 font-semibold text-bronze-600 dark:text-bronze-300'
                        : 'text-slate-muted hover:text-charcoal-900 dark:text-slate-soft dark:hover:text-parchment-100'
                    }`}
                  >
                    {group.group.split(' ')[0]}
                  </button>
                ))}
              </div>

              <div className="mt-3 rounded-lg border border-parchment-200 bg-parchment-100/70 p-3.5 dark:border-charcoal-800 dark:bg-charcoal-850">
                <p className="font-mono text-[11px] uppercase text-olive-700 dark:text-olive-400">
                  {portfolioConfig.about.stackGroups[activeStackTab].group}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {portfolioConfig.about.stackGroups[activeStackTab].items.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-parchment-300 bg-parchment-50 px-2 py-1 font-mono text-[11px] text-charcoal-800 dark:border-charcoal-700 dark:bg-charcoal-900 dark:text-parchment-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-olive-600/25 bg-olive-600/5 p-3.5 dark:border-olive-400/20 dark:bg-olive-400/5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase text-olive-700 dark:text-olive-400">
                <BookOpen className="h-3.5 w-3.5" />
                Academic &amp; Lab Track
              </div>
              <p className="mt-1.5 text-sm font-semibold text-charcoal-900 dark:text-parchment-100">
                {portfolioConfig.education.institution}
              </p>
              <p className="mt-0.5 text-xs text-slate-muted dark:text-slate-soft">
                {portfolioConfig.education.degree} ({portfolioConfig.education.level})
              </p>
              <p className="mt-2 font-mono text-[11px] text-bronze-600 dark:text-bronze-300">
                + {portfolioConfig.education.trainingPrograms[0]}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
