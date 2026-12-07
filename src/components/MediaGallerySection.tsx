import React, { useEffect, useState } from 'react';
import { Film, Image as ImageIcon, UploadCloud, X } from 'lucide-react';
import { MediaAssetItem, portfolioConfig } from '../config/portfolioConfig';

type MediaCategoryFilter = 'All' | MediaAssetItem['category'];

const MEDIA_CATEGORIES: MediaCategoryFilter[] = [
  'All',
  'Hardware & Prototypes',
  'Engineering Experiments',
  'University & UNMTA',
  'CAD & 3D Modelling',
  'Behind the Scenes',
];

export const MediaGallerySection: React.FC = () => {
  const [category, setCategory] = useState<MediaCategoryFilter>('All');
  const [lightboxItem, setLightboxItem] = useState<MediaAssetItem | null>(null);
  const [failedAssets, setFailedAssets] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    if (lightboxItem) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [lightboxItem]);

  const items = portfolioConfig.mediaGallery.filter(
    (item) => category === 'All' || item.category === category
  );

  return (
    <section id="media-gallery" className="border-b border-parchment-300/70 py-14 dark:border-charcoal-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-bronze-500 dark:text-bronze-300">
              05 // Visual Documentation &amp; Demos
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-charcoal-900 sm:text-3xl dark:text-parchment-50">
              Media &amp; Lab Gallery
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-muted dark:text-slate-soft">
            Authentic hardware photographs, lab demonstration videos, and UNMTA campus highlights.
            Un-supplied visual categories are marked clearly as upload slots.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mt-6 flex flex-wrap gap-1.5">
          {MEDIA_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                category === cat
                  ? 'bg-olive-600 font-medium text-parchment-50 dark:bg-olive-500 dark:text-charcoal-950'
                  : 'border border-parchment-300 bg-parchment-50 text-charcoal-800 hover:border-bronze-400 dark:border-charcoal-700 dark:bg-charcoal-900 dark:text-parchment-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive Media Grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const isBroken = failedAssets[item.id];
            if (item.type === 'placeholder' || isBroken) {
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-dashed border-parchment-300 bg-parchment-50/60 p-4 dark:border-charcoal-700 dark:bg-charcoal-900/50"
                >
                  <div>
                    <div className="flex h-36 flex-col items-center justify-center rounded-lg bg-parchment-200/60 text-center dark:bg-charcoal-850">
                      <UploadCloud className="h-6 w-6 text-bronze-400" />
                      <span className="mt-2 font-mono text-[10px] uppercase tracking-wider text-slate-muted dark:text-slate-soft">
                        Media Placeholder
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-sm font-semibold text-charcoal-900 dark:text-parchment-100">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-muted dark:text-slate-soft">
                      {item.caption}
                    </p>
                  </div>
                  <span className="mt-3 font-mono text-[10px] text-bronze-500 dark:text-bronze-300">
                    {item.category}
                  </span>
                </div>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group flex flex-col overflow-hidden rounded-xl border border-parchment-300 bg-parchment-50 text-left transition-all hover:-translate-y-0.5 hover:border-bronze-400 dark:border-charcoal-800 dark:bg-charcoal-900"
              >
                <div className="relative h-44 w-full overflow-hidden bg-charcoal-950">
                  {item.type === 'video' ? (
                    <video
                      src={item.src}
                      muted
                      playsInline
                      preload="metadata"
                      onError={() => setFailedAssets((prev) => ({ ...prev, [item.id]: true }))}
                      className="h-full w-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      onError={() => setFailedAssets((prev) => ({ ...prev, [item.id]: true }))}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded bg-charcoal-950/80 px-2 py-0.5 font-mono text-[10px] text-parchment-100 backdrop-blur-sm">
                    {item.type === 'video' ? (
                      <>
                        <Film className="h-3 w-3 text-bronze-300" />
                        VIDEO
                      </>
                    ) : (
                      <>
                        <ImageIcon className="h-3 w-3 text-olive-400" />
                        PHOTO
                      </>
                    )}
                  </span>
                </div>
                <div className="p-3.5">
                  <p className="font-mono text-[10px] uppercase text-bronze-500 dark:text-bronze-300">
                    {item.category}
                  </p>
                  <h3 className="mt-1 line-clamp-1 font-display text-sm font-semibold text-charcoal-900 dark:text-parchment-50">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-muted dark:text-slate-soft">
                    {item.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-950/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-charcoal-700 bg-charcoal-900 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-charcoal-800 px-5 py-3.5">
              <div>
                <p className="font-mono text-[11px] uppercase text-bronze-300">{lightboxItem.category}</p>
                <h3 className="font-display text-base font-semibold text-parchment-50">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close media viewer"
                className="rounded-lg border border-charcoal-700 p-1.5 text-parchment-200 hover:border-bronze-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex max-h-[70vh] items-center justify-center bg-charcoal-950">
              {lightboxItem.type === 'video' ? (
                <video
                  src={lightboxItem.src}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[68vh] w-full object-contain"
                />
              ) : (
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  className="max-h-[68vh] w-auto object-contain"
                />
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-charcoal-800 px-5 py-3 text-xs text-slate-soft">
              <span>{lightboxItem.caption}</span>
              {lightboxItem.sourceRepo && (
                <span className="font-mono text-[11px] text-olive-400">
                  Source: ZaccyDreamer/{lightboxItem.sourceRepo}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
