import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Copy, ExternalLink, Layers, Palette } from 'lucide-react';
import { usePortfolio } from '../context/portfolioStore';
import { Reveal } from '../components/ui/MotionPrimitives';

export function GraphicDetailPage() {
  const { slug } = useParams();
  const { graphicsWorks } = usePortfolio();
  const [copiedHex, setCopiedHex] = useState('');

  const art = graphicsWorks.find((g) => g.slug === slug);

  if (!art) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-24 md:px-6">
        <h1 className="text-3xl font-semibold text-ink">Artwork not found</h1>
        <Link
          to="/graphics"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-cta-bg px-5 py-2.5 text-sm font-medium text-cta-fg"
        >
          <ArrowLeft className="size-4" />
          Back to Graphics Gallery
        </Link>
      </div>
    );
  }

  const related = graphicsWorks
    .filter((g) => g.category === art.category && g.slug !== art.slug)
    .slice(0, 3);

  const copyHex = (hex) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(''), 1400);
  };

  return (
    <article className="py-12 md:py-20">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <Reveal>
          <Link
            to="/graphics"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="size-3.5" />
            Back to Graphics Gallery
          </Link>
        </Reveal>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.25fr_1fr]">
          {/* Framed Artwork Stage */}
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-border bg-surface p-3 shadow-xs">
              <div className="flex items-center justify-center overflow-hidden rounded-xl border border-border bg-[#121212]">
                <img
                  src={art.imageUrl}
                  alt={art.title}
                  className="max-h-[78vh] w-full object-contain"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1">
                <span className="font-mono text-xs text-muted">
                  {art.format} {art.width && art.height ? `· ${art.width}×${art.height}px` : ''}
                </span>
                <a
                  href={art.imageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
                >
                  Open full resolution
                  <ExternalLink className="size-3" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Creative Breakdown */}
          <Reveal delay={0.08}>
            <div className="space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-accent-wash px-3 py-1 font-mono text-xs text-accent-deep">
                    {art.category}
                  </span>
                  <span className="font-mono text-xs text-muted">{art.year}</span>
                </div>

                <h1 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-ink md:text-4xl">
                  {art.title}
                </h1>
                <p className="mt-1 text-base text-muted">{art.subtitle}</p>
              </div>

              {art.tagline && (
                <div className="rounded-2xl border border-border bg-surface p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wide text-muted">
                    Campaign Tagline
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">&ldquo;{art.tagline}&rdquo;</p>
                </div>
              )}

              <div className="rounded-2xl border border-border bg-surface p-5">
                <p className="font-mono text-[11px] uppercase tracking-wide text-muted">
                  Creative Direction &amp; Brief
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink">{art.designBrief}</p>
              </div>

              {art.palette?.length > 0 && (
                <div className="rounded-2xl border border-border bg-surface p-5">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-muted">
                    <Palette className="size-3.5 text-accent" />
                    Color Palette (click to copy)
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {art.palette.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => copyHex(hex)}
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-canvas px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-accent/40"
                      >
                        <span
                          className="size-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: hex }}
                        />
                        {hex}
                        {copiedHex === hex ? (
                          <Check className="size-3 text-accent" />
                        ) : (
                          <Copy className="size-3 text-muted" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="rounded-2xl border border-border bg-surface p-5">
                <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-muted">
                  <Layers className="size-3.5 text-accent" />
                  Techniques &amp; Tools
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[...(art.techniques || []), ...(art.tools || [])].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-canvas px-3 py-1 text-xs text-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Related Works */}
        {related.length > 0 && (
          <section className="mt-20 border-t border-border pt-12">
            <Reveal>
              <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
                More in {art.category}
              </h2>
            </Reveal>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {related.map((item, i) => (
                <Reveal key={item.slug} delay={0.05 * i} className="group">
                  <Link
                    to={`/graphics/${item.slug}`}
                    className="block overflow-hidden rounded-2xl border border-border bg-surface p-2.5 transition-[transform,box-shadow] duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[0_4px_14px_rgba(0,0,0,0.04)]"
                  >
                    <div
                      className={`overflow-hidden rounded-xl border border-border bg-canvas ${
                        item.category === 'Movie Posters'
                          ? 'aspect-[2/3]'
                          : item.category === 'Outdoor Billboards'
                            ? 'aspect-[16/10]'
                            : 'aspect-square'
                      }`}
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="px-1 pt-2.5 pb-1">
                      <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                      <p className="text-xs text-muted">{item.subtitle}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
