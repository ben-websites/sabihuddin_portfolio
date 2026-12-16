import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Film,
  Layers,
  Monitor,
  Palette,
  Sparkles,
  X,
} from 'lucide-react';
import { GRAPHICS_CATEGORIES } from '../data/portfolioData';
import { usePortfolio } from '../context/portfolioStore';
import { Reveal } from '../components/ui/MotionPrimitives';

function ArtworkCard({ art, aspectClass, onOpenLightbox }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-2.5 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-accent/35 hover:shadow-[0_4px_18px_rgba(0,0,0,0.05)]">
      <button
        type="button"
        onClick={() => onOpenLightbox(art)}
        className={`relative w-full overflow-hidden rounded-xl border border-border bg-canvas text-left ${aspectClass}`}
      >
        <img
          src={art.imageUrl}
          alt={art.title}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="pointer-events-none absolute right-2.5 top-2.5 flex size-8 items-center justify-center rounded-full border border-white/40 bg-black/55 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
          <Expand className="size-3.5" />
        </span>
      </button>

      <div className="flex flex-1 flex-col justify-between px-1.5 pt-3 pb-1">
        <div>
          <div className="flex items-start justify-between gap-2">
            <Link
              to={`/graphics/${art.slug}`}
              className="text-sm font-semibold text-ink transition-colors hover:text-accent"
            >
              {art.title}
            </Link>
            <span className="shrink-0 font-mono text-[11px] text-muted">{art.year}</span>
          </div>
          <p className="mt-0.5 text-xs text-muted">{art.subtitle}</p>
        </div>

        <div className="mt-3 flex items-center justify-between pt-2 border-t border-border/60">
          <div className="flex items-center gap-1">
            {(art.palette || []).slice(0, 4).map((hex) => (
              <span
                key={hex}
                title={hex}
                className="size-3 rounded-full border border-black/10"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
          <Link
            to={`/graphics/${art.slug}`}
            className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-accent hover:underline"
          >
            Details
            <ArrowUpRight className="size-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function GraphicsPage() {
  const { graphicsWorks } = usePortfolio();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCategory = searchParams.get('category');
  const activeCategory =
    paramCategory && GRAPHICS_CATEGORIES.includes(paramCategory) ? paramCategory : 'All';
  const [lightboxArt, setLightboxArt] = useState(null);

  const selectCategory = (cat) => {
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const counts = useMemo(() => {
    const c = { All: graphicsWorks.length };
    for (const g of graphicsWorks) {
      c[g.category] = (c[g.category] || 0) + 1;
    }
    return c;
  }, [graphicsWorks]);

  const moviePosters = useMemo(
    () => graphicsWorks.filter((g) => g.category === 'Movie Posters'),
    [graphicsWorks]
  );
  const billboards = useMemo(
    () => graphicsWorks.filter((g) => g.category === 'Outdoor Billboards'),
    [graphicsWorks]
  );
  const productPosters = useMemo(
    () => graphicsWorks.filter((g) => g.category === 'Product & Brand Posters'),
    [graphicsWorks]
  );

  const visibleFlat = useMemo(() => {
    if (activeCategory === 'All') return graphicsWorks;
    return graphicsWorks.filter((g) => g.category === activeCategory);
  }, [graphicsWorks, activeCategory]);

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (!lightboxArt) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxArt(null);
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const idx = visibleFlat.findIndex((a) => a.slug === lightboxArt.slug);
        if (idx === -1) return;
        const nextIdx =
          e.key === 'ArrowRight'
            ? (idx + 1) % visibleFlat.length
            : (idx - 1 + visibleFlat.length) % visibleFlat.length;
        setLightboxArt(visibleFlat[nextIdx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxArt, visibleFlat]);

  const stepLightbox = (dir) => {
    if (!lightboxArt) return;
    const idx = visibleFlat.findIndex((a) => a.slug === lightboxArt.slug);
    if (idx === -1) return;
    const nextIdx = (idx + dir + visibleFlat.length) % visibleFlat.length;
    setLightboxArt(visibleFlat[nextIdx]);
  };

  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <Reveal>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="size-3.5" />
            Back to overview
          </Link>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-wash px-3 py-1 font-mono text-xs text-accent-deep">
              <Palette className="size-3.5" />
              Section 02 · Graphic Design &amp; Photoshop
            </span>
            <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
              {graphicsWorks.length} artworks · Hosted on Cloudinary CDN
            </span>
          </div>

          <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink md:text-5xl">
            Posters, logos, billboards &amp; movie key art.
          </h1>
          <p className="mt-4 max-w-[66ch] text-base leading-relaxed text-muted">
            Every commercial ad creative, custom brand visual, highway billboard campaign, and
            theatrical thriller poster I&apos;ve crafted in Adobe Photoshop. Click any piece to
            inspect it full-screen or open its full creative breakdown.
          </p>
        </Reveal>

        {/* Category Tabs */}
        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {GRAPHICS_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => selectCategory(cat)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? 'border-accent/40 bg-accent-wash text-accent-deep'
                      : 'border-border bg-surface text-muted hover:border-accent/30 hover:text-ink'
                  }`}
                >
                  {cat}
                  <span className="font-mono text-xs opacity-75">{counts[cat] || 0}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Exhibition Chapters — Preserving each format's exact aspect ratio */}
        <div className="mt-12 space-y-16">
          {(activeCategory === 'All' || activeCategory === 'Movie Posters') &&
            moviePosters.length > 0 && (
              <section>
                <Reveal>
                  <div className="mb-6 flex flex-wrap items-end justify-between gap-2 border-b border-border pb-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-accent">
                        <Film className="size-3.5" />
                        Collection 01 · Theatrical Key Art
                      </span>
                      <h2 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-ink">
                        Cinematic Movie Posters
                      </h2>
                    </div>
                    <span className="font-mono text-xs text-muted">
                      {moviePosters.length} posters · 2:3 vertical format
                    </span>
                  </div>
                </Reveal>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {moviePosters.map((art, i) => (
                    <Reveal key={art.slug} delay={0.04 * i}>
                      <ArtworkCard
                        art={art}
                        aspectClass="aspect-[2/3]"
                        onOpenLightbox={setLightboxArt}
                      />
                    </Reveal>
                  ))}
                </div>
              </section>
            )}

          {(activeCategory === 'All' || activeCategory === 'Outdoor Billboards') &&
            billboards.length > 0 && (
              <section>
                <Reveal>
                  <div className="mb-6 flex flex-wrap items-end justify-between gap-2 border-b border-border pb-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-accent">
                        <Monitor className="size-3.5" />
                        Collection 02 · Out-Of-Home Advertising
                      </span>
                      <h2 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-ink">
                        Outdoor Billboard Campaigns
                      </h2>
                    </div>
                    <span className="font-mono text-xs text-muted">
                      {billboards.length} hoardings · Widescreen OOH mockups
                    </span>
                  </div>
                </Reveal>
                <div className="grid gap-5 md:grid-cols-2">
                  {billboards.map((art, i) => (
                    <Reveal
                      key={art.slug}
                      delay={0.04 * i}
                      className={i === 0 ? 'md:col-span-2' : ''}
                    >
                      <ArtworkCard
                        art={art}
                        aspectClass={i === 0 ? 'aspect-[16/9]' : 'aspect-[16/10]'}
                        onOpenLightbox={setLightboxArt}
                      />
                    </Reveal>
                  ))}
                </div>
              </section>
            )}

          {(activeCategory === 'All' || activeCategory === 'Product & Brand Posters') &&
            productPosters.length > 0 && (
              <section>
                <Reveal>
                  <div className="mb-6 flex flex-wrap items-end justify-between gap-2 border-b border-border pb-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-accent">
                        <Sparkles className="size-3.5" />
                        Collection 03 · Commercial Ads &amp; Brand Identity
                      </span>
                      <h2 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-ink">
                        Product, Brand &amp; Logo Posters
                      </h2>
                    </div>
                    <span className="font-mono text-xs text-muted">
                      {productPosters.length} campaigns · 1:1 editorial square
                    </span>
                  </div>
                </Reveal>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {productPosters.map((art, i) => (
                    <Reveal key={art.slug} delay={0.03 * i}>
                      <ArtworkCard
                        art={art}
                        aspectClass="aspect-square"
                        onOpenLightbox={setLightboxArt}
                      />
                    </Reveal>
                  ))}
                </div>
              </section>
            )}
        </div>

        {/* Design Craft Summary */}
        <section className="mt-20 border-t border-border pt-14">
          <Reveal>
            <div className="rounded-2xl border border-border bg-surface p-6 md:p-8">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-accent">
                <Layers className="size-4" />
                Visual Craft &amp; Photoshop Toolkit
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink">
                From concept brief to print &amp; social-ready deliverables.
              </h2>
              <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted">
                Every poster is built layer-by-layer with disciplined visual hierarchy, lighting
                match, custom typography treatments, and color harmony suited for social feeds,
                luxury packaging, highway billboards, and theatrical key art.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  'Adobe Photoshop',
                  'Photo Manipulation',
                  'Logo & Emblem Design',
                  'OOH Billboard Mockups',
                  'Theatrical Movie Key Art',
                  'Color Grading & Lighting',
                  'Typography & Layout',
                  'Social Ad Creatives',
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-canvas px-3.5 py-1 text-xs text-ink"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </section>
      </div>

      {/* Interactive Gallery Lightbox Modal */}
      <AnimatePresence>
        {lightboxArt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxArt(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl lg:grid-cols-[1.35fr_1fr]"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setLightboxArt(null)}
                aria-label="Close preview"
                className="absolute right-3 top-3 z-20 flex size-9 items-center justify-center rounded-full border border-border bg-surface/95 text-ink shadow-xs hover:text-accent"
              >
                <X className="size-4" />
              </button>

              {/* Image stage */}
              <div className="relative flex max-h-[55vh] items-center justify-center bg-[#141414] p-4 lg:max-h-[88vh] lg:p-6">
                <img
                  src={lightboxArt.imageUrl}
                  alt={lightboxArt.title}
                  className="max-h-full max-w-full rounded-lg object-contain shadow-lg"
                />

                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous artwork"
                  className="absolute left-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm transition-transform hover:scale-105"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next artwork"
                  className="absolute right-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm transition-transform hover:scale-105"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>

              {/* Metadata drawer */}
              <div
                data-lenis-prevent
                className="flex flex-col justify-between overflow-y-auto p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 pr-8">
                    <span className="rounded-full bg-accent-wash px-2.5 py-0.5 font-mono text-[11px] text-accent-deep">
                      {lightboxArt.category}
                    </span>
                    <span className="font-mono text-xs text-muted">{lightboxArt.format}</span>
                  </div>

                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink">
                    {lightboxArt.title}
                  </h3>
                  <p className="text-sm text-muted">{lightboxArt.subtitle}</p>

                  {lightboxArt.tagline && (
                    <p className="mt-4 rounded-xl border border-border bg-canvas px-3.5 py-2.5 font-mono text-xs text-ink">
                      &ldquo;{lightboxArt.tagline}&rdquo;
                    </p>
                  )}

                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {lightboxArt.designBrief}
                  </p>

                  {lightboxArt.palette?.length > 0 && (
                    <div className="mt-5">
                      <p className="font-mono text-[11px] uppercase tracking-wide text-muted">
                        Color Palette
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {lightboxArt.palette.map((hex) => (
                          <span
                            key={hex}
                            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink"
                          >
                            <span
                              className="size-3 rounded-full border border-black/10"
                              style={{ backgroundColor: hex }}
                            />
                            {hex}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {lightboxArt.techniques?.length > 0 && (
                    <div className="mt-5">
                      <p className="font-mono text-[11px] uppercase tracking-wide text-muted">
                        Techniques
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {lightboxArt.techniques.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-border bg-canvas px-2.5 py-1 text-xs text-ink"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                  <span className="font-mono text-[11px] text-muted">
                    Use ← / → keys to browse
                  </span>
                  <Link
                    to={`/graphics/${lightboxArt.slug}`}
                    onClick={() => setLightboxArt(null)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-cta-bg px-4 py-2 text-xs font-medium text-cta-fg hover:bg-cta-hover"
                  >
                    Full artwork page
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
