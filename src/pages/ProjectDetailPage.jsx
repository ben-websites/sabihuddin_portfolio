import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Cpu,
  Layers,
  Milestone,
  Sparkles,
  Users,
} from 'lucide-react';
import { GitHubIcon } from '../components/ui/BrandIcons';
import { usePortfolio } from '../context/portfolioStore';
import { Reveal } from '../components/ui/MotionPrimitives';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const { webProjects } = usePortfolio();

  const index = webProjects.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? webProjects[index] : null;

  if (!project) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-24 md:px-6">
        <h1 className="text-3xl font-semibold text-ink">Project not found</h1>
        <p className="mt-2 text-muted">
          The project you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link
          to="/web-development"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-cta-bg px-5 py-2.5 text-sm font-medium text-cta-fg"
        >
          <ArrowLeft className="size-4" />
          Back to Web Development
        </Link>
      </div>
    );
  }

  const prevProject = index > 0 ? webProjects[index - 1] : null;
  const nextProject = index < webProjects.length - 1 ? webProjects[index + 1] : null;
  const isComingSoon = project.status === 'Coming Soon';

  return (
    <article className="py-12 md:py-20">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        {/* Breadcrumb */}
        <Reveal>
          <Link
            to="/web-development"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="size-3.5" />
            All Web Development projects
          </Link>
        </Reveal>

        {/* Header */}
        <Reveal delay={0.05}>
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-wash px-3 py-1 font-mono text-xs text-accent-deep">
              {isComingSoon ? <Clock className="size-3" /> : <Sparkles className="size-3" />}
              {project.badge || project.status}
            </span>
            <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
              {project.category}
            </span>
            <span className="font-mono text-xs text-muted">{project.year}</span>
          </div>

          <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink md:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-lg font-medium text-muted">{project.subtitle}</p>
          <p className="mt-5 max-w-[68ch] text-base leading-relaxed text-ink">
            {project.summary}
          </p>

          {/* Action Row */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-cta-bg py-2.5 pl-6 pr-2.5 text-sm font-medium text-cta-fg transition-colors hover:bg-cta-hover"
              >
                Visit live site
                <span className="flex size-7 items-center justify-center rounded-full bg-current/15 transition-transform group-hover:-translate-y-px group-hover:translate-x-px">
                  <ArrowUpRight className="size-3.5" />
                </span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent"
              >
                <GitHubIcon className="size-4" />
                GitHub Profile
              </a>
            )}
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-muted transition-colors hover:border-accent/40 hover:text-ink"
            >
              Discuss a similar system
            </Link>
          </div>
        </Reveal>

        {/* Hero Framed Mockup */}
        <Reveal delay={0.1}>
          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-surface p-2 md:p-3">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-canvas">
              <img
                src={project.coverUrl}
                alt={`${project.title} live UI preview`}
                className="size-full object-cover object-top"
              />
            </div>
          </div>
        </Reveal>

        {/* Coming Soon Notice Banner */}
        {isComingSoon && (
          <Reveal delay={0.12}>
            <div className="mt-8 rounded-2xl border border-accent/25 bg-accent-wash/60 p-5 md:p-6">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-accent" />
                <div>
                  <h2 className="text-sm font-semibold text-accent-deep">
                    Upcoming Build · Active Architecture Blueprint
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-ink/80">
                    This web application is currently in active planning and upcoming development.
                    The architecture, Firestore schemas, role permissions, and phased rollout plan
                    below outline how it is being built.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Problem & Solution Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal delay={0.08}>
            <div className="h-full rounded-2xl border border-border bg-surface p-6">
              <span className="font-mono text-xs uppercase tracking-wide text-muted">
                01 · The Problem
              </span>
              <h2 className="mt-2 text-xl font-semibold text-ink">Why this system matters</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{project.problem}</p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="h-full rounded-2xl border border-border bg-surface p-6">
              <span className="font-mono text-xs uppercase tracking-wide text-accent">
                02 · The Solution
              </span>
              <h2 className="mt-2 text-xl font-semibold text-ink">How it is engineered</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{project.solution}</p>
            </div>
          </Reveal>
        </div>

        {/* Architecture & Tech Stack */}
        <Reveal delay={0.1}>
          <div className="mt-6 rounded-2xl border border-border bg-surface p-6 md:p-8">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-muted">
              <Cpu className="size-4 text-accent" />
              03 · Technical Architecture &amp; Stack
            </div>
            <p className="mt-3 max-w-[75ch] text-sm leading-relaxed text-ink">
              {project.architecture}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.techStack?.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border bg-canvas px-3.5 py-1.5 font-mono text-xs text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Role-Based Portals / Modules */}
        {project.roles?.length > 0 && (
          <Reveal delay={0.12}>
            <div className="mt-6 rounded-2xl border border-border bg-surface p-6 md:p-8">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-muted">
                <Users className="size-4 text-accent" />
                04 · Role Workspaces &amp; Modules
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.roles.map((roleLine) => {
                  const [title, desc] = roleLine.split(' — ');
                  return (
                    <div
                      key={roleLine}
                      className="rounded-xl border border-border bg-canvas p-4"
                    >
                      <h3 className="text-sm font-semibold text-ink">{title}</h3>
                      {desc && (
                        <p className="mt-1 text-xs leading-relaxed text-muted">{desc}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        )}

        {/* Key Highlights */}
        {project.highlights?.length > 0 && (
          <Reveal delay={0.14}>
            <div className="mt-6 rounded-2xl border border-border bg-surface p-6 md:p-8">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-muted">
                <Layers className="size-4 text-accent" />
                05 · Key Highlights
              </div>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                  >
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}

        {/* Development Roadmap (for upcoming builds) */}
        {project.roadmap?.length > 0 && (
          <Reveal delay={0.16}>
            <div className="mt-6 rounded-2xl border border-border bg-surface p-6 md:p-8">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-accent">
                <Milestone className="size-4" />
                06 · Phased Build Roadmap
              </div>
              <div className="mt-5 space-y-3">
                {project.roadmap.map((step, i) => (
                  <div
                    key={step}
                    className="flex items-start gap-3.5 rounded-xl border border-border bg-canvas p-4"
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-wash font-mono text-xs font-semibold text-accent-deep">
                      {i + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-ink">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {/* Prev / Next Project Navigation */}
        <div className="mt-14 grid gap-4 border-t border-border pt-10 sm:grid-cols-2">
          {prevProject ? (
            <Link
              to={`/project/${prevProject.slug}`}
              className="group rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/40"
            >
              <span className="inline-flex items-center gap-1 font-mono text-xs text-muted">
                <ArrowLeft className="size-3" />
                Previous project
              </span>
              <p className="mt-1.5 text-base font-semibold text-ink group-hover:text-accent">
                {prevProject.title}
              </p>
              <p className="text-xs text-muted">{prevProject.subtitle}</p>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              to={`/project/${nextProject.slug}`}
              className="group rounded-2xl border border-border bg-surface p-5 text-right transition-colors hover:border-accent/40"
            >
              <span className="inline-flex items-center justify-end gap-1 font-mono text-xs text-muted">
                Next project
                <ArrowRight className="size-3" />
              </span>
              <p className="mt-1.5 text-base font-semibold text-ink group-hover:text-accent">
                {nextProject.title}
              </p>
              <p className="text-xs text-muted">{nextProject.subtitle}</p>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
