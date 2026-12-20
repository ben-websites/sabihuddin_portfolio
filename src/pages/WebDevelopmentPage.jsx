import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Clock,
  Code2,
  Database,
  Layers,
  Server,
  Sparkles,
} from 'lucide-react';
import { usePortfolio } from '../context/portfolioStore';
import { Reveal } from '../components/ui/MotionPrimitives';

const FILTERS = ['All', 'Client Served', 'Platform Builds', 'UI Template', 'Coming Soon'];

const CAPABILITIES = [
  {
    icon: Layers,
    title: 'Frontend Architecture',
    desc: 'Responsive React.js & JavaScript interfaces with modular component systems, Tailwind CSS, and crisp editorial typography.',
  },
  {
    icon: Server,
    title: 'Backend & Auth Systems',
    desc: 'Role-based portals, REST APIs, Node.js, PHP/Laravel, and zero-Express serverless Firebase architectures.',
  },
  {
    icon: Database,
    title: 'Database Engineering',
    desc: 'Structured relational & NoSQL schemas across Cloud Firestore, PostgreSQL, MongoDB, and MySQL with Cloudinary media pipelines.',
  },
];

function isClientWork(p) {
  return p.isClientProject || p.slug === 'tawakkal-engineering' || p.slug === 'pak-sheerazi';
}

function ProjectRowCard({ proj, idx, clientHighlight = false }) {
  return (
    <Reveal delay={0.04 * idx} className="group">
      <div
        className={`grid gap-6 rounded-2xl border bg-surface p-5 transition-[transform,box-shadow,border-color] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:shadow-[0_4px_18px_rgba(0,0,0,0.05)] md:grid-cols-[1.1fr_1.15fr] md:items-center md:p-6 ${
          clientHighlight
            ? 'border-accent/30 group-hover:border-accent/55'
            : 'border-border group-hover:border-accent/35'
        }`}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-muted">
              0{proj.sortOrder || idx + 1} · {proj.year}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-xs ${
                proj.status === 'Coming Soon'
                  ? 'border border-accent/30 bg-accent-wash text-accent-deep'
                  : 'bg-accent-wash text-accent-deep'
              }`}
            >
              {clientHighlight && <BadgeCheck className="size-3" />}
              {proj.status === 'Coming Soon' && <Clock className="size-3" />}
              {proj.badge || proj.status}
            </span>
          </div>

          <Link to={`/project/${proj.slug}`}>
            <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink transition-colors hover:text-accent">
              {proj.title}
            </h3>
          </Link>
          <p className="mt-0.5 text-sm font-medium text-muted">{proj.subtitle}</p>
          <p className="mt-3 text-sm leading-relaxed text-ink">{proj.summary}</p>

          {proj.highlights?.length > 0 && (
            <ul className="mt-4 space-y-1.5">
              {proj.highlights.slice(0, 2).map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 text-xs leading-relaxed text-muted"
                >
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-accent" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-5 flex flex-wrap gap-1.5">
            {proj.techStack?.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-canvas px-2.5 py-0.5 font-mono text-[11px] text-muted"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              to={`/project/${proj.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
            >
              {proj.status === 'Coming Soon'
                ? 'Explore blueprint & roadmap'
                : 'Read full case study'}
              <ArrowUpRight className="size-4" />
            </Link>

            {proj.liveUrl && (
              <a
                href={proj.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-cta-bg px-4 py-1.5 text-xs font-medium text-cta-fg transition-colors hover:bg-cta-hover"
              >
                Open live site
                <ArrowUpRight className="size-3.5" />
              </a>
            )}
          </div>
        </div>

        <Link
          to={`/project/${proj.slug}`}
          className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-canvas"
        >
          <img
            src={proj.coverUrl}
            alt={`${proj.title} live UI preview`}
            loading="lazy"
            className="size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {proj.status === 'Coming Soon' && (
            <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/95 px-3 py-1 font-mono text-[11px] font-medium text-accent-deep shadow-xs backdrop-blur-sm">
              <Sparkles className="size-3" />
              Planned Build · Architecture Ready
            </div>
          )}
        </Link>
      </div>
    </Reveal>
  );
}

export function WebDevelopmentPage() {
  const { webProjects } = usePortfolio();
  const [activeFilter, setActiveFilter] = useState('All');

  const clientProjects = useMemo(() => webProjects.filter(isClientWork), [webProjects]);
  const platformBuilds = useMemo(
    () => webProjects.filter((p) => !isClientWork(p) && p.status === 'Shipped'),
    [webProjects]
  );
  const templates = useMemo(
    () => webProjects.filter((p) => p.status === 'UI Template'),
    [webProjects]
  );
  const upcoming = useMemo(
    () => webProjects.filter((p) => p.status === 'Coming Soon'),
    [webProjects]
  );

  const counts = {
    All: webProjects.length,
    'Client Served': clientProjects.length,
    'Platform Builds': platformBuilds.length,
    'UI Template': templates.length,
    'Coming Soon': upcoming.length,
  };

  const filteredSingle = useMemo(() => {
    if (activeFilter === 'Client Served') return clientProjects;
    if (activeFilter === 'Platform Builds') return platformBuilds;
    if (activeFilter === 'UI Template') return templates;
    if (activeFilter === 'Coming Soon') return upcoming;
    return webProjects;
  }, [activeFilter, clientProjects, platformBuilds, templates, upcoming, webProjects]);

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
              <Code2 className="size-3.5" />
              Section 01 · Web Development
            </span>
            <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
              {clientProjects.length} client-served · {webProjects.length} total
            </span>
          </div>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink md:text-5xl">
            Client deliveries, full-stack platforms &amp; upcoming builds.
          </h1>
          <p className="mt-4 max-w-[66ch] text-base leading-relaxed text-muted">
            Starting with my real client-served production launches —{' '}
            <strong className="font-medium text-ink">Tawakkal Engineering</strong> and{' '}
            <strong className="font-medium text-ink">Pak Sheerazi</strong> — followed by multi-role
            platforms (<strong className="font-medium text-ink">Sports Hub</strong>,{' '}
            <strong className="font-medium text-ink">SmartSociety</strong>,{' '}
            <strong className="font-medium text-ink">Ben&apos;s Store</strong>,{' '}
            <strong className="font-medium text-ink">EventSphere</strong>) and upcoming builds.
          </p>
        </Reveal>

        {/* Filter Pills */}
        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => {
              const active = activeFilter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setActiveFilter(f)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? 'border-accent/40 bg-accent-wash text-accent-deep'
                      : 'border-border bg-surface text-muted hover:border-accent/30 hover:text-ink'
                  }`}
                >
                  {f}
                  <span className="font-mono text-xs opacity-75">{counts[f] || 0}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grouped Exhibition when viewing All: Client Served FIRST, then Others */}
        {activeFilter === 'All' ? (
          <div className="mt-12 space-y-14">
            <section>
              <Reveal>
                <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b border-border pb-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-accent">
                      <BadgeCheck className="size-3.5" />
                      Client-Served Production Websites
                    </span>
                    <h2 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-ink">
                      Tawakkal Engineering &amp; Pak Sheerazi
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-muted">
                    {clientProjects.length} live client deliveries
                  </span>
                </div>
              </Reveal>
              <div className="space-y-6">
                {clientProjects.map((proj, idx) => (
                  <ProjectRowCard key={proj.slug} proj={proj} idx={idx} clientHighlight />
                ))}
              </div>
            </section>

            <section>
              <Reveal>
                <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b border-border pb-3">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wide text-muted">
                      Full-Stack Platforms, Templates &amp; Upcoming Pipeline
                    </span>
                    <h2 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-ink">
                      Other web projects
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-muted">
                    {webProjects.length - clientProjects.length} builds
                  </span>
                </div>
              </Reveal>
              <div className="space-y-6">
                {webProjects
                  .filter((p) => !isClientWork(p))
                  .map((proj, idx) => (
                    <ProjectRowCard key={proj.slug} proj={proj} idx={idx} />
                  ))}
              </div>
            </section>
          </div>
        ) : (
          <div className="mt-10 space-y-6">
            {filteredSingle.map((proj, idx) => (
              <ProjectRowCard
                key={proj.slug}
                proj={proj}
                idx={idx}
                clientHighlight={isClientWork(proj)}
              />
            ))}
          </div>
        )}

        {/* Engineering Pillars */}
        <section className="mt-20 border-t border-border pt-14">
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink md:text-3xl">
              How I build web products
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {CAPABILITIES.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={0.05 * i}>
                <div className="h-full rounded-2xl border border-border bg-surface p-5">
                  <div className="flex size-9 items-center justify-center rounded-xl border border-border bg-canvas text-accent">
                    <Icon className="size-4" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
