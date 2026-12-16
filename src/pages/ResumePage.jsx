import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Printer,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/ui/BrandIcons';
import {
  CERTIFICATIONS,
  EDUCATION,
  SKILLS_MATRIX,
  STRENGTHS,
} from '../data/portfolioData';
import { usePortfolio } from '../context/portfolioStore';
import { Reveal } from '../components/ui/MotionPrimitives';

export function ResumePage() {
  const { profile, webProjects } = usePortfolio();

  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
            >
              <ArrowLeft className="size-3.5" />
              Back to overview
            </Link>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full bg-cta-bg px-5 py-2 text-xs font-medium text-cta-fg transition-colors hover:bg-cta-hover"
            >
              <Printer className="size-3.5" />
              Print / Save PDF
            </button>
          </div>
        </Reveal>

        {/* CV Sheet */}
        <Reveal delay={0.06}>
          <div className="mt-6 rounded-2xl border border-border bg-surface p-6 md:p-10 print:border-none print:p-0">
            {/* Header */}
            <div className="flex flex-col gap-6 border-b border-border pb-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-3xl font-semibold tracking-[-0.03em] text-ink md:text-4xl">
                  {profile.fullName}
                </h1>
                <p className="mt-1 font-mono text-xs uppercase tracking-wide text-accent">
                  {profile.headline}
                </p>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="size-3.5 text-accent" />
                    {profile.phones.map((p, i) => (
                      <span key={p.display}>
                        {i > 0 && ' / '}
                        <a href={p.href} className="hover:text-ink">
                          {p.display}
                        </a>
                      </span>
                    ))}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="size-3.5 text-accent" />
                    {profile.emails.map((em, i) => (
                      <span key={em}>
                        {i > 0 && ' / '}
                        <a href={`mailto:${em}`} className="hover:text-ink">
                          {em}
                        </a>
                      </span>
                    ))}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3.5 text-accent" />
                    {profile.address}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-4 text-xs">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline"
                  >
                    <GitHubIcon className="size-3.5" />
                    {profile.github.replace('https://', '')}
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline"
                  >
                    <LinkedInIcon className="size-3.5" />
                    {profile.linkedin.replace('https://www.', '').replace('https://', '')}
                  </a>
                </div>
              </div>

              <div className="shrink-0">
                <img
                  src={profile.portraitUrl}
                  alt={profile.fullName}
                  className="size-24 rounded-2xl border border-border object-cover object-top"
                />
              </div>
            </div>

            {/* Professional Profile */}
            <section className="border-b border-border py-7">
              <h2 className="font-mono text-xs uppercase tracking-wide text-muted">
                Professional Profile
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink">
                Full-Stack Web Developer, Website Manager, and Graphic Designer with practical
                hands-on experience across modern frontend and backend engineering as well as
                commercial Adobe Photoshop design. Skilled in building responsive web applications,
                REST APIs, database-driven systems, and e-commerce solutions using React,
                JavaScript, HTML5, CSS3, PHP, Laravel, Node.js, Express, MySQL, SQL, MongoDB, and
                Firebase. Comfortable taking a project from visual branding and UI development
                through backend integration, database management, testing, troubleshooting, and
                deployment. Also experienced with Shopify, e-commerce workflows, accounts knowledge,
                and AI-powered development tools.
              </p>
            </section>

            {/* Core Technical Skills */}
            <section className="border-b border-border py-7">
              <h2 className="font-mono text-xs uppercase tracking-wide text-muted">
                Core Technical &amp; Creative Skills
              </h2>
              <div className="mt-4 space-y-3.5">
                {SKILLS_MATRIX.map((group) => (
                  <div
                    key={group.category}
                    className="grid gap-1 sm:grid-cols-[155px_1fr] sm:items-baseline"
                  >
                    <span className="font-mono text-xs font-medium text-ink">
                      {group.category}
                    </span>
                    <p className="text-sm text-muted">{group.items.join(' · ')}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Selected Projects */}
            <section className="border-b border-border py-7">
              <h2 className="font-mono text-xs uppercase tracking-wide text-muted">
                Selected Projects &amp; Upcoming Builds
              </h2>
              <div className="mt-4 space-y-5">
                {webProjects.map((p) => (
                  <div key={p.slug}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <Link
                        to={`/project/${p.slug}`}
                        className="group inline-flex items-center gap-1.5 text-base font-semibold text-ink hover:text-accent"
                      >
                        {p.title} — {p.subtitle}
                        <ArrowUpRight className="size-3.5 text-muted group-hover:text-accent print:hidden" />
                      </Link>
                      <span className="font-mono text-xs text-accent-deep">
                        {p.status} · {p.year}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-muted">
                      {p.techStack?.join(' · ')}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.summary}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="border-b border-border py-7">
              <h2 className="font-mono text-xs uppercase tracking-wide text-muted">Education</h2>
              <div className="mt-4 space-y-3">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                  >
                    <div>
                      <h3 className="text-sm font-semibold text-ink">{edu.degree}</h3>
                      <p className="text-xs text-muted">{edu.institution}</p>
                    </div>
                    <span className="font-mono text-xs text-muted">{edu.period}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Courses & Certifications */}
            <section className="border-b border-border py-7">
              <h2 className="font-mono text-xs uppercase tracking-wide text-muted">
                Courses &amp; Certifications
              </h2>
              <div className="mt-4 space-y-2.5">
                {CERTIFICATIONS.map((c) => (
                  <div
                    key={c.title}
                    className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                  >
                    <p className="text-sm text-ink">
                      <span className="font-medium">{c.title}</span>{' '}
                      <span className="text-muted">— {c.provider}</span>
                    </p>
                    <span className="font-mono text-xs text-muted">{c.year}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Strengths */}
            <section className="pt-7">
              <h2 className="font-mono text-xs uppercase tracking-wide text-muted">
                Professional Strengths
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {STRENGTHS.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-border bg-canvas px-3 py-1 text-xs text-ink"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
