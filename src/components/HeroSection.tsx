import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Cpu, Download, Mail, MapPin } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import { BrandMark } from './BrandMark';

export const HeroSection: React.FC = () => {
  const interests = portfolioConfig.hero.typingInterests;
  const [interestIndex, setInterestIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const current = interests[interestIndex];
    let timeout: number;

    if (!isDeleting && displayedText.length < current.length) {
      timeout = window.setTimeout(() => {
        setDisplayedText(current.slice(0, displayedText.length + 1));
      }, 42);
    } else if (!isDeleting && displayedText.length === current.length) {
      timeout = window.setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = window.setTimeout(() => {
        setDisplayedText(current.slice(0, displayedText.length - 1));
      }, 22);
    } else {
      setIsDeleting(false);
      setInterestIndex((prev) => (prev + 1) % interests.length);
    }

    return () => window.clearTimeout(timeout);
  }, [displayedText, isDeleting, interestIndex, interests]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="relative overflow-hidden border-b border-parchment-300/70 dark:border-charcoal-800">
      {/* Subtle architectural schematic grid + PCB vector traces */}
      <div className="eng-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <svg
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-[0.07] dark:opacity-[0.09]"
        viewBox="0 0 600 500"
        fill="none"
        aria-hidden="true"
      >
        <path d="M80 60H240L290 110H480" stroke="#7C9A82" strokeWidth="1.5" />
        <path d="M120 140H310L360 190H540" stroke="#C49250" strokeWidth="1.5" />
        <path d="M60 280H210L260 230H430L480 280H580" stroke="#7C9A82" strokeWidth="1.5" />
        <path d="M160 360H320L365 405H520" stroke="#C49250" strokeWidth="1.5" />
        <circle cx="240" cy="60" r="4" fill="#7C9A82" />
        <circle cx="480" cy="110" r="4" fill="#7C9A82" />
        <circle cx="360" cy="190" r="4" fill="#C49250" />
        <circle cx="260" cy="230" r="4" fill="#7C9A82" />
        <circle cx="365" cy="405" r="4" fill="#C49250" />
        <rect x="400" y="295" width="76" height="44" rx="4" stroke="#7C9A82" strokeWidth="1.5" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Identity & Intro */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-olive-600/30 bg-olive-600/10 px-3 py-1 font-mono text-xs text-olive-700 dark:border-olive-400/25 dark:bg-olive-400/10 dark:text-olive-400">
              <MapPin className="h-3.5 w-3.5" />
              <span>{portfolioConfig.hero.greeting}</span>
            </div>

            <div className="mt-5">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-bronze-500 dark:text-bronze-300">
                {portfolioConfig.brand.tagline}
              </p>
              <div className="mt-2 flex items-center gap-3">
                <BrandMark size={54} className="rounded-xl" />
                <h1 className="font-display text-4xl font-bold tracking-tight text-charcoal-900 sm:text-5xl dark:text-parchment-50">
                  Zacc Munuhe
                </h1>
              </div>
            </div>

            <p className="mt-4 max-w-2xl font-display text-xl font-medium leading-snug text-charcoal-800 sm:text-2xl dark:text-parchment-200">
              {portfolioConfig.hero.headline}
            </p>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-muted sm:text-base dark:text-slate-soft">
              {portfolioConfig.hero.supportingText}
            </p>

            {/* Subtle typing discipline bar */}
            <div className="mt-5 flex items-center gap-2.5 rounded-lg border border-parchment-300 bg-parchment-50/90 px-3.5 py-2.5 font-mono text-xs sm:max-w-lg dark:border-charcoal-700 dark:bg-charcoal-900/90">
              <Cpu className="h-4 w-4 shrink-0 text-olive-600 dark:text-olive-400" />
              <span className="text-slate-muted dark:text-slate-soft">FOCUS //</span>
              <span className="truncate font-medium text-charcoal-900 dark:text-parchment-100">
                {displayedText}
                <span className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-bronze-400 align-middle" />
              </span>
            </div>

            {/* Action buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 rounded-lg bg-olive-600 px-4 py-2.5 text-sm font-medium text-parchment-50 transition-colors hover:bg-olive-700 dark:bg-olive-500 dark:hover:bg-olive-400 dark:hover:text-charcoal-950"
              >
                Explore My Projects
                <ArrowRight className="h-4 w-4" />
              </button>

              <Link
                to="/journey"
                className="inline-flex items-center gap-2 rounded-lg border border-bronze-400/60 bg-bronze-400/10 px-4 py-2.5 text-sm font-medium text-bronze-600 transition-colors hover:bg-bronze-400/20 dark:border-bronze-400/40 dark:text-bronze-300"
              >
                <Compass className="h-4 w-4" />
                My Tech Journey
              </Link>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 rounded-lg border border-parchment-300 bg-parchment-50 px-4 py-2.5 text-sm font-medium text-charcoal-900 transition-colors hover:border-charcoal-700 dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-parchment-100 dark:hover:border-parchment-300"
              >
                <Mail className="h-4 w-4" />
                Contact Me
              </button>

              {portfolioConfig.cv.available && portfolioConfig.cv.cvUrl && (
                <a
                  href={portfolioConfig.cv.cvUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-parchment-300 px-4 py-2.5 text-sm font-medium text-slate-muted transition-colors hover:border-bronze-400 hover:text-charcoal-900 dark:border-charcoal-700 dark:text-slate-soft dark:hover:text-parchment-100"
                >
                  <Download className="h-4 w-4" />
                  {portfolioConfig.cv.label}
                </a>
              )}
            </div>
          </motion.div>

          {/* Right Portrait & Technical Dossier Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="mx-auto max-w-sm rounded-2xl border border-parchment-300 bg-parchment-50 p-4 shadow-sm dark:border-charcoal-700 dark:bg-charcoal-900">
              <div className="flex items-center justify-between border-b border-parchment-200 pb-3 font-mono text-[11px] text-slate-muted dark:border-charcoal-800 dark:text-slate-soft">
                <span>ENGINEER DOSSIER // ZM-02</span>
                <span className="inline-flex items-center gap-1.5 text-olive-600 dark:text-olive-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-olive-500" />
                  ACTIVE LAB
                </span>
              </div>

              <div className="mt-3 overflow-hidden rounded-xl border border-parchment-200 bg-charcoal-900 dark:border-charcoal-800">
                {!imgError ? (
                  <img
                    src={portfolioConfig.hero.profileImage}
                    alt={portfolioConfig.hero.profileAlt}
                    onError={() => setImgError(true)}
                    className="aspect-[4/4.3] w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-[4/4.3] w-full flex-col items-center justify-center bg-charcoal-850 p-6 text-center">
                    <span className="font-display text-3xl font-bold text-bronze-300">ZM</span>
                    <span className="mt-2 font-mono text-xs text-slate-soft">
                      Portrait asset placeholder (/media/profile-zacc.jpeg)
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-lg border border-parchment-200 bg-parchment-100/70 p-2.5 dark:border-charcoal-800 dark:bg-charcoal-850">
                  <p className="font-mono text-[10px] uppercase text-slate-muted dark:text-slate-soft">Programme</p>
                  <p className="mt-0.5 font-medium text-charcoal-900 dark:text-parchment-100">
                    BSc Microprocessor Tech, Control &amp; Inst.
                  </p>
                </div>
                <div className="rounded-lg border border-parchment-200 bg-parchment-100/70 p-2.5 dark:border-charcoal-800 dark:bg-charcoal-850">
                  <p className="font-mono text-[10px] uppercase text-slate-muted dark:text-slate-soft">Leadership</p>
                  <p className="mt-0.5 font-medium text-charcoal-900 dark:text-parchment-100">
                    Secretary-General, UNMTA (UoN)
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Compact Info Strip */}
        <div className="mt-10 grid grid-cols-2 gap-3 border-t border-parchment-300/70 pt-6 sm:grid-cols-4 dark:border-charcoal-800">
          {portfolioConfig.hero.infoStrip.map((item) => (
            <div
              key={item}
              className="flex items-center gap-2.5 rounded-lg border border-parchment-300/70 bg-parchment-50/70 px-3.5 py-2.5 dark:border-charcoal-800 dark:bg-charcoal-900/60"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-bronze-400" />
              <span className="font-mono text-xs font-medium text-charcoal-800 dark:text-parchment-200">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
