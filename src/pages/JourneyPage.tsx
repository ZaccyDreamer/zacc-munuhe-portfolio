import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  Calendar,
  Compass,
  ExternalLink,
  Github,
  GraduationCap,
} from 'lucide-react';
import { JourneyMilestone, portfolioConfig } from '../config/portfolioConfig';

type JourneyCategoryFilter = 'All' | JourneyMilestone['category'];

const CATEGORIES: JourneyCategoryFilter[] = [
  'All',
  'Education',
  'Embedded',
  'AI & Software',
  'CAD & Hardware',
  'Leadership',
  'Ambition',
];

export const JourneyPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<JourneyCategoryFilter>('All');
  const [expandedMilestone, setExpandedMilestone] = useState<string | null>(
    portfolioConfig.journeyTimeline[0]?.id || null
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.title = 'MY JOURNEY — Zacc Munuhe';
    return () => {
      document.title = 'ZACC MUNUHE — Embedded Systems, AI/ML & Engineering Portfolio';
    };
  }, []);

  const filtered = portfolioConfig.journeyTimeline.filter(
    (m) => selectedCategory === 'All' || m.category === selectedCategory
  );

  return (
    <main className="min-h-screen py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-muted transition-colors hover:text-bronze-500 dark:text-slate-soft dark:hover:text-bronze-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio Overview
        </Link>

        {/* Page Hero */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-6 rounded-2xl border border-parchment-300 bg-parchment-50 p-6 sm:p-8 dark:border-charcoal-700 dark:bg-charcoal-900"
        >
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-bronze-500 dark:text-bronze-300">
            <Compass className="h-4 w-4" />
            <span>MY JOURNEY // CHRONICLE &amp; LEADERSHIP</span>
          </div>

          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-charcoal-900 sm:text-4xl dark:text-parchment-50">
            My Tech &amp; Engineering Journey
          </h1>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-muted dark:text-slate-soft">
            From my earliest HTML experiments and joining the University of Nairobi to study{' '}
            <strong className="font-semibold text-charcoal-900 dark:text-parchment-100">
              {portfolioConfig.education.degree}
            </strong>
            , through bare-metal embedded systems, OpenSCAD CAD, Rust networking, AI/ML tooling, and serving as{' '}
            <strong className="font-semibold text-olive-700 dark:text-olive-400">
              Secretary-General of UNMTA
            </strong>
            .
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-parchment-200 bg-parchment-100/80 p-3 dark:border-charcoal-800 dark:bg-charcoal-850">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-slate-muted dark:text-slate-soft">
                <GraduationCap className="h-3.5 w-3.5 text-olive-500" />
                Current Degree
              </div>
              <p className="mt-1 text-xs font-semibold text-charcoal-900 dark:text-parchment-100">
                UoN · Year 2 Microprocessor Tech, Control &amp; Inst.
              </p>
            </div>
            <div className="rounded-lg border border-parchment-200 bg-parchment-100/80 p-3 dark:border-charcoal-800 dark:bg-charcoal-850">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-slate-muted dark:text-slate-soft">
                <Award className="h-3.5 w-3.5 text-bronze-400" />
                UNMTA Governance
              </div>
              <p className="mt-1 text-xs font-semibold text-charcoal-900 dark:text-parchment-100">
                First-Year Rep → Secretary-General
              </p>
            </div>
            <div className="rounded-lg border border-parchment-200 bg-parchment-100/80 p-3 dark:border-charcoal-800 dark:bg-charcoal-850">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-slate-muted dark:text-slate-soft">
                <Calendar className="h-3.5 w-3.5 text-olive-500" />
                Editable Milestones
              </div>
              <p className="mt-1 text-xs text-slate-muted dark:text-slate-soft">
                Timeline entries update cleanly in <code className="font-mono">portfolioConfig.ts</code>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Timeline Category Filters */}
        <div className="mt-8 flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                selectedCategory === cat
                  ? 'bg-olive-600 font-medium text-parchment-50 dark:bg-olive-500 dark:text-charcoal-950'
                  : 'border border-parchment-300 bg-parchment-50 text-charcoal-800 hover:border-bronze-400 dark:border-charcoal-700 dark:bg-charcoal-900 dark:text-parchment-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive Vertical Timeline */}
        <div className="relative mt-8 space-y-6 before:absolute before:bottom-2 before:left-4 before:top-2 before:w-px before:bg-parchment-300 dark:before:bg-charcoal-700 sm:before:left-6">
          {filtered.map((milestone, idx) => {
            const isExpanded = expandedMilestone === milestone.id;
            return (
              <motion.article
                key={milestone.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
                className="relative pl-11 sm:pl-16"
              >
                {/* Node Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute left-2.5 top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 sm:left-[18px] ${
                    isExpanded
                      ? 'border-bronze-400 bg-bronze-400'
                      : 'border-olive-600 bg-parchment-100 dark:border-olive-400 dark:bg-charcoal-950'
                  }`}
                />

                <div className="rounded-xl border border-parchment-300 bg-parchment-50 p-5 transition-colors hover:border-bronze-400/60 dark:border-charcoal-800 dark:bg-charcoal-900">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-olive-600/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-olive-700 dark:bg-olive-400/15 dark:text-olive-400">
                        {milestone.category}
                      </span>
                      <span className="font-mono text-xs text-bronze-600 dark:text-bronze-300">
                        {milestone.period}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedMilestone(isExpanded ? null : milestone.id)
                      }
                      className="font-mono text-xs text-slate-muted hover:text-charcoal-900 dark:text-slate-soft dark:hover:text-parchment-100"
                    >
                      {isExpanded ? 'Collapse −' : 'Expand +'}
                    </button>
                  </div>

                  <h2 className="mt-2.5 font-display text-lg font-bold text-charcoal-900 sm:text-xl dark:text-parchment-50">
                    {milestone.title}
                  </h2>
                  <p className="font-mono text-xs text-slate-muted dark:text-slate-soft">
                    {milestone.organization}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-800 dark:text-parchment-200">
                    {milestone.summary}
                  </p>

                  {isExpanded && (
                    <div className="mt-4 space-y-4 border-t border-parchment-200 pt-4 dark:border-charcoal-800">
                      <ul className="space-y-2">
                        {milestone.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-charcoal-800 dark:text-parchment-200"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze-400" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      {milestone.media && (
                        <div className="overflow-hidden rounded-lg border border-parchment-200 bg-charcoal-950 dark:border-charcoal-800">
                          {milestone.media.type === 'video' ? (
                            <video
                              src={milestone.media.src}
                              controls
                              playsInline
                              preload="metadata"
                              className="max-h-72 w-full object-contain"
                            />
                          ) : (
                            <img
                              src={milestone.media.src}
                              alt={milestone.media.caption}
                              loading="lazy"
                              className="max-h-64 w-full object-cover"
                            />
                          )}
                          <p className="border-t border-charcoal-800 px-3 py-2 font-mono text-[11px] text-slate-soft">
                            {milestone.media.caption}
                          </p>
                        </div>
                      )}

                      {(milestone.projectRepoUrl || milestone.projectLiveUrl) && (
                        <div className="flex flex-wrap gap-2.5">
                          {milestone.projectRepoUrl && (
                            <a
                              href={milestone.projectRepoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-parchment-300 bg-parchment-100 px-3 py-1.5 font-mono text-xs text-charcoal-900 hover:border-bronze-400 dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-parchment-100"
                            >
                              <Github className="h-3.5 w-3.5" />
                              Related Repository
                            </a>
                          )}
                          {milestone.projectLiveUrl && (
                            <a
                              href={milestone.projectLiveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-olive-600 px-3 py-1.5 font-mono text-xs text-parchment-50 hover:bg-olive-700 dark:bg-olive-500 dark:hover:bg-olive-400 dark:hover:text-charcoal-950"
                            >
                              Live Deployment
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-parchment-300 bg-parchment-50 p-6 dark:border-charcoal-700 dark:bg-charcoal-900">
          <div>
            <h3 className="font-display text-lg font-semibold text-charcoal-900 dark:text-parchment-50">
              Want to collaborate on hardware, AI, or student innovation?
            </h3>
            <p className="mt-1 text-xs text-slate-muted dark:text-slate-soft">
              Explore the full repository showcase or reach out directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/#projects"
              className="rounded-lg border border-parchment-300 px-4 py-2 font-mono text-xs font-medium text-charcoal-900 hover:border-bronze-400 dark:border-charcoal-700 dark:text-parchment-100"
            >
              View Projects
            </Link>
            <Link
              to="/#contact"
              className="rounded-lg bg-olive-600 px-4 py-2 font-mono text-xs font-medium text-parchment-50 hover:bg-olive-700 dark:bg-olive-500 dark:hover:bg-olive-400 dark:hover:text-charcoal-950"
            >
              Contact Zacc
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};
