import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';

export const NotFoundPage: React.FC = () => {
  return (
    <main className="flex min-h-[75vh] items-center justify-center px-4 py-16">
      <div className="max-w-md rounded-2xl border border-parchment-300 bg-parchment-50 p-8 text-center dark:border-charcoal-700 dark:bg-charcoal-900">
        <div className="mx-auto flex justify-center">
          <BrandMark size={48} />
        </div>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-bronze-500 dark:text-bronze-300">
          SIGNAL LOST // HTTP 404
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-charcoal-900 dark:text-parchment-50">
          Route Not Found
        </h1>
        <p className="mt-2 text-sm text-slate-muted dark:text-slate-soft">
          The requested address is not mapped in Zacc Munuhe’s portfolio workspace.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg bg-olive-600 px-4 py-2 font-mono text-xs font-medium text-parchment-50 hover:bg-olive-700 dark:bg-olive-500 dark:hover:bg-olive-400 dark:hover:text-charcoal-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return Home
          </Link>
          <Link
            to="/journey"
            className="inline-flex items-center gap-1.5 rounded-lg border border-parchment-300 px-4 py-2 font-mono text-xs font-medium text-charcoal-900 hover:border-bronze-400 dark:border-charcoal-700 dark:text-parchment-100"
          >
            <Compass className="h-3.5 w-3.5" />
            My Journey
          </Link>
        </div>
      </div>
    </main>
  );
};
