import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { ThemeMode } from '../hooks/useTheme';
import { portfolioConfig } from '../config/portfolioConfig';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectsDropdownOpen, setProjectsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
    setProjectsDropdownOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProjectsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navigateToSection = (sectionId: string) => {
    setMobileOpen(false);
    setProjectsDropdownOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isJourney = location.pathname === '/journey';

  return (
    <header className="sticky top-0 z-40 border-b border-parchment-300/80 bg-parchment-100/90 backdrop-blur-md dark:border-charcoal-800 dark:bg-charcoal-950/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze-400 rounded-lg"
        >
          <BrandMark size={34} />
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold tracking-[0.16em] text-charcoal-900 dark:text-parchment-50">
              {portfolioConfig.brand.name}
            </span>
            <span className="hidden whitespace-nowrap font-mono text-[10px] uppercase tracking-wider text-slate-muted dark:text-slate-soft lg:block">
              Hardware · AI · Systems
            </span>
          </div>
        </Link>

        {/* Desktop compact navigation */}
        <nav aria-label="Main Navigation" className="hidden items-center gap-1 md:flex">
          <button
            type="button"
            onClick={() => navigateToSection('home')}
            className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium tracking-wider transition-colors ${
              !isJourney
                ? 'text-charcoal-900 hover:bg-parchment-200/70 dark:text-parchment-100 dark:hover:bg-charcoal-850'
                : 'text-slate-muted hover:text-charcoal-900 dark:text-slate-soft dark:hover:text-parchment-100'
            }`}
          >
            HOME
          </button>

          <button
            type="button"
            onClick={() => navigateToSection('about')}
            className="rounded-md px-3 py-1.5 font-mono text-xs font-medium tracking-wider text-slate-muted transition-colors hover:bg-parchment-200/70 hover:text-charcoal-900 dark:text-slate-soft dark:hover:bg-charcoal-850 dark:hover:text-parchment-100"
          >
            ABOUT
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setProjectsDropdownOpen((o) => !o)}
              aria-expanded={projectsDropdownOpen}
              className="inline-flex items-center gap-1 rounded-md px-3 py-1.5 font-mono text-xs font-medium tracking-wider text-slate-muted transition-colors hover:bg-parchment-200/70 hover:text-charcoal-900 dark:text-slate-soft dark:hover:bg-charcoal-850 dark:hover:text-parchment-100"
            >
              PROJECTS
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${projectsDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            {projectsDropdownOpen && (
              <div className="absolute left-0 mt-2 w-60 rounded-lg border border-parchment-300 bg-parchment-50 p-1.5 shadow-xl dark:border-charcoal-700 dark:bg-charcoal-900">
                <button
                  type="button"
                  onClick={() => navigateToSection('projects')}
                  className="flex w-full flex-col rounded-md px-3 py-2 text-left transition-colors hover:bg-parchment-200/70 dark:hover:bg-charcoal-800"
                >
                  <span className="text-xs font-semibold text-charcoal-900 dark:text-parchment-100">
                    All Projects &amp; GitHub Sync
                  </span>
                  <span className="text-[11px] text-slate-muted dark:text-slate-soft">
                    Embedded, AI/ML, Rust &amp; CAD repositories
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateToSection('web-showcase')}
                  className="flex w-full flex-col rounded-md px-3 py-2 text-left transition-colors hover:bg-parchment-200/70 dark:hover:bg-charcoal-800"
                >
                  <span className="text-xs font-semibold text-charcoal-900 dark:text-parchment-100">
                    Software &amp; Web Deployments
                  </span>
                  <span className="text-[11px] text-slate-muted dark:text-slate-soft">
                    Live sites &amp; full-stack platforms
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateToSection('media-gallery')}
                  className="flex w-full flex-col rounded-md px-3 py-2 text-left transition-colors hover:bg-parchment-200/70 dark:hover:bg-charcoal-800"
                >
                  <span className="text-xs font-semibold text-charcoal-900 dark:text-parchment-100">
                    Media &amp; Lab Gallery
                  </span>
                  <span className="text-[11px] text-slate-muted dark:text-slate-soft">
                    Bench photos, demos &amp; UNMTA events
                  </span>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigateToSection('engineering')}
            className="rounded-md px-3 py-1.5 font-mono text-xs font-medium tracking-wider text-slate-muted transition-colors hover:bg-parchment-200/70 hover:text-charcoal-900 dark:text-slate-soft dark:hover:bg-charcoal-850 dark:hover:text-parchment-100"
          >
            ENGINEERING
          </button>

          <Link
            to="/journey"
            className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium tracking-wider transition-colors ${
              isJourney
                ? 'bg-olive-600/15 text-olive-700 dark:bg-olive-400/15 dark:text-olive-400'
                : 'text-slate-muted hover:bg-parchment-200/70 hover:text-charcoal-900 dark:text-slate-soft dark:hover:bg-charcoal-850 dark:hover:text-parchment-100'
            }`}
          >
            JOURNEY
          </Link>

          <button
            type="button"
            onClick={() => navigateToSection('contact')}
            className="rounded-md px-3 py-1.5 font-mono text-xs font-medium tracking-wider text-slate-muted transition-colors hover:bg-parchment-200/70 hover:text-charcoal-900 dark:text-slate-soft dark:hover:bg-charcoal-850 dark:hover:text-parchment-100"
          >
            CONTACT
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-parchment-300 bg-parchment-50 text-charcoal-900 transition-colors hover:border-bronze-400 dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-parchment-100 dark:hover:border-bronze-400"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-bronze-300" /> : <Moon className="h-4 w-4 text-olive-600" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-parchment-300 bg-parchment-50 text-charcoal-900 md:hidden dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-parchment-100"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-parchment-300 bg-parchment-50 px-4 py-3 md:hidden dark:border-charcoal-800 dark:bg-charcoal-900">
          <div className="flex flex-col gap-1">
            {[
              { label: 'HOME', id: 'home' },
              { label: 'ABOUT', id: 'about' },
              { label: 'PROJECTS', id: 'projects' },
              { label: 'ENGINEERING & 3D CAD', id: 'engineering' },
              { label: 'SOFTWARE & WEB', id: 'web-showcase' },
              { label: 'MEDIA GALLERY', id: 'media-gallery' },
              { label: 'LEADERSHIP', id: 'leadership' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateToSection(item.id)}
                className="rounded-md px-3 py-2 text-left font-mono text-xs tracking-wider text-charcoal-800 hover:bg-parchment-200 dark:text-parchment-200 dark:hover:bg-charcoal-800"
              >
                {item.label}
              </button>
            ))}
            <Link
              to="/journey"
              className="rounded-md px-3 py-2 font-mono text-xs font-semibold tracking-wider text-olive-700 hover:bg-olive-600/10 dark:text-olive-400"
            >
              MY JOURNEY →
            </Link>
            <button
              type="button"
              onClick={() => navigateToSection('contact')}
              className="rounded-md px-3 py-2 text-left font-mono text-xs tracking-wider text-bronze-600 hover:bg-bronze-400/10 dark:text-bronze-300"
            >
              CONTACT
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
