import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { portfolioConfig } from '../config/portfolioConfig';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const jumpTo = (id: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-parchment-300 bg-parchment-50 dark:border-charcoal-800 dark:bg-charcoal-950">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark size={36} />
              <div>
                <p className="font-display text-sm font-bold tracking-[0.18em] text-charcoal-900 dark:text-parchment-50">
                  {portfolioConfig.brand.name}
                </p>
                <p className="font-mono text-xs text-slate-muted dark:text-slate-soft">
                  {portfolioConfig.brand.location} · University of Nairobi
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-muted dark:text-slate-soft">
              Engineering technologist &amp; developer building across embedded microcontrollers, AI/ML workflows,
              parametric 3D CAD, and modern full-stack software.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-charcoal-800 dark:text-parchment-200">
              Navigation
            </p>
            <div className="mt-3 grid grid-cols-2 gap-y-2 text-sm">
              <button
                type="button"
                onClick={() => jumpTo('home')}
                className="text-left text-slate-muted hover:text-bronze-500 dark:text-slate-soft dark:hover:text-bronze-300"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => jumpTo('about')}
                className="text-left text-slate-muted hover:text-bronze-500 dark:text-slate-soft dark:hover:text-bronze-300"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => jumpTo('projects')}
                className="text-left text-slate-muted hover:text-bronze-500 dark:text-slate-soft dark:hover:text-bronze-300"
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => jumpTo('engineering')}
                className="text-left text-slate-muted hover:text-bronze-500 dark:text-slate-soft dark:hover:text-bronze-300"
              >
                Engineering &amp; CAD
              </button>
              <Link
                to="/journey"
                className="text-slate-muted hover:text-bronze-500 dark:text-slate-soft dark:hover:text-bronze-300"
              >
                My Journey
              </Link>
              <button
                type="button"
                onClick={() => jumpTo('contact')}
                className="text-left text-slate-muted hover:text-bronze-500 dark:text-slate-soft dark:hover:text-bronze-300"
              >
                Contact
              </button>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-charcoal-800 dark:text-parchment-200">
              Connect
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href="https://github.com/ZaccyDreamer"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-parchment-300 text-charcoal-800 transition-colors hover:border-bronze-400 hover:text-bronze-500 dark:border-charcoal-700 dark:text-parchment-200 dark:hover:border-bronze-400"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/zacc-munuhe-ab4509388"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-parchment-300 text-charcoal-800 transition-colors hover:border-bronze-400 hover:text-bronze-500 dark:border-charcoal-700 dark:text-parchment-200 dark:hover:border-bronze-400"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${portfolioConfig.contact.email}`}
                aria-label="Email Zacc Munuhe"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-parchment-300 text-charcoal-800 transition-colors hover:border-bronze-400 hover:text-bronze-500 dark:border-charcoal-700 dark:text-parchment-200 dark:hover:border-bronze-400"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
            <a
              href={`mailto:${portfolioConfig.contact.email}`}
              className="mt-3 inline-block font-mono text-xs text-slate-muted hover:text-bronze-500 dark:text-slate-soft dark:hover:text-bronze-300"
            >
              {portfolioConfig.contact.email}
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-parchment-300/70 pt-6 sm:flex-row dark:border-charcoal-800">
          <p className="font-mono text-xs text-slate-muted dark:text-slate-soft">
            &copy; {year} Zacc Munuhe. Crafted in Nairobi, Kenya.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 rounded-md border border-parchment-300 px-3 py-1.5 font-mono text-xs text-charcoal-800 transition-colors hover:border-bronze-400 hover:text-bronze-500 dark:border-charcoal-700 dark:text-parchment-200 dark:hover:border-bronze-400"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
