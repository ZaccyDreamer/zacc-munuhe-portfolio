import React from 'react';
import { Link } from 'react-router-dom';
import { Award, ExternalLink, Users } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

export const LeadershipSection: React.FC = () => {
  const { leadership } = portfolioConfig;

  return (
    <section id="leadership" className="border-b border-parchment-300/70 py-14 dark:border-charcoal-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-bronze-500 dark:text-bronze-300">
              06 // Leadership &amp; Technical Community
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-charcoal-900 sm:text-3xl dark:text-parchment-50">
              UNMTA &amp; Engineering Outreach
            </h2>
          </div>
          <Link
            to="/journey"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-olive-700 hover:text-bronze-500 dark:text-olive-400"
          >
            Read full leadership story on My Journey →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Leadership Summary & Photo */}
          <div className="rounded-xl border border-parchment-300 bg-parchment-50 p-5 lg:col-span-5 dark:border-charcoal-700 dark:bg-charcoal-900">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-olive-600/15 text-olive-700 dark:bg-olive-400/15 dark:text-olive-400">
                <Users className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-charcoal-900 dark:text-parchment-50">
                  {leadership.currentRole}
                </h3>
                <p className="font-mono text-[11px] text-slate-muted dark:text-slate-soft">
                  {leadership.organization}
                </p>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-charcoal-800 dark:text-parchment-200">
              {leadership.summary}
            </p>

            <div className="mt-4 overflow-hidden rounded-lg border border-parchment-200 bg-charcoal-950 dark:border-charcoal-800">
              <img
                src="/media/unmta-alumni-talk.jpg"
                alt="UNMTA students and alumni session"
                loading="lazy"
                className="h-44 w-full object-cover"
              />
            </div>

            <div className="mt-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-muted dark:text-slate-soft">
                Ecosystem Collaborations
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {leadership.collaborations.map((partner) => (
                  <span
                    key={partner}
                    className="rounded border border-parchment-300 bg-parchment-100 px-2 py-0.5 font-mono text-[10px] text-charcoal-800 dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-parchment-200"
                  >
                    {partner}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Event & Governance Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {leadership.highlights.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-xl border border-parchment-300 bg-parchment-50 p-5 dark:border-charcoal-800 dark:bg-charcoal-900"
              >
                <div>
                  <span className="inline-flex items-center gap-1 rounded bg-bronze-400/15 px-2 py-0.5 font-mono text-[10px] font-medium text-bronze-600 dark:text-bronze-300">
                    <Award className="h-3 w-3" />
                    {item.tag}
                  </span>
                  <h3 className="mt-3 font-display text-base font-semibold text-charcoal-900 dark:text-parchment-50">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-muted dark:text-slate-soft">
                    {item.detail}
                  </p>
                </div>

                {item.externalUrl && (
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-medium text-olive-700 hover:text-bronze-500 dark:text-olive-400"
                  >
                    View Event Photos
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
