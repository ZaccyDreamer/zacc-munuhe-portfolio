import React, { useEffect } from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { MediaGallerySection } from '../components/MediaGallerySection';
import { portfolioConfig } from '../config/portfolioConfig';

export const GalleryPage: React.FC = () => {
  const { leadership } = portfolioConfig;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.title = 'GALLERY — Zacc Munuhe';
    return () => {
      document.title = 'ZACC MUNUHE — Embedded Systems, AI/ML & Engineering Portfolio';
    };
  }, []);

  return (
    <main className="min-h-screen py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8 rounded-2xl border border-parchment-300 bg-parchment-50 p-6 dark:border-charcoal-700 dark:bg-charcoal-900 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-bronze-500 dark:text-bronze-300">Gallery / Field Notes</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-charcoal-900 dark:text-parchment-50 sm:text-4xl">Media &amp; Lab Gallery</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-muted dark:text-slate-soft">
            Hardware photographs, lab demonstrations, campus highlights, and UNMTA leadership moments.
          </p>
        </header>

        <section className="mb-8 rounded-2xl border border-parchment-300 bg-gradient-to-r from-parchment-50 to-parchment-100 p-6 dark:border-charcoal-700 dark:from-charcoal-900 dark:to-charcoal-850 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-olive-600/15 text-olive-700 dark:bg-olive-400/15 dark:text-olive-400"><Award className="h-5 w-5" /></div>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-bronze-500 dark:text-bronze-300">Leadership</p>
              <h2 className="mt-1 font-display text-xl font-bold text-charcoal-900 dark:text-parchment-50">{leadership.currentRole} · UNMTA (Current)</h2>
              <p className="mt-1 text-sm text-slate-muted dark:text-slate-soft">{leadership.organization}</p>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-charcoal-800 dark:text-parchment-200">{leadership.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {leadership.highlights.map((item) => (
                  <div key={item.title} className="rounded-xl border border-parchment-300 bg-white/70 p-4 dark:border-charcoal-700 dark:bg-charcoal-900/70 sm:min-w-64 sm:flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-bronze-500 dark:text-bronze-300">{item.tag}</p>
                    <h3 className="mt-1 font-display text-sm font-semibold text-charcoal-900 dark:text-parchment-50">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-muted dark:text-slate-soft">{item.detail}</p>
                    {item.externalUrl && <a href={item.externalUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] text-olive-700 hover:text-bronze-500 dark:text-olive-400">View event photos <ExternalLink className="h-3 w-3" /></a>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
      <MediaGallerySection />
    </main>
  );
};
