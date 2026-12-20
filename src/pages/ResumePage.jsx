import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Download,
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
  SPOKEN_LANGUAGES,
  STRENGTHS,
} from '../data/portfolioData';
import { usePortfolio } from '../context/portfolioStore';
import { Reveal } from '../components/ui/MotionPrimitives';

export function ResumePage() {
  const { profile, webProjects } = usePortfolio();

  const clientProjects = webProjects.filter(
    (p) =>
      p.isClientProject ||
      p.slug === 'tawakkal-engineering' ||
      p.slug === 'pak-sheerazi'
  );
  const clientSlugs = new Set(clientProjects.map((p) => p.slug));
  const otherProjects = webProjects.filter(
    (p) => !clientSlugs.has(p.slug) && p.status !== 'Coming Soon'
  );

  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
            >
              <ArrowLeft className="size-3.5" />
              Back to overview
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={profile.cvPdfUrl || '/Sabih_Uddin_Qureshi_CV.pdf'}
                download="Sabih_Uddin_Qureshi_CV.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-cta-bg px-5 py-2 text-xs font-medium text-cta-fg transition-colors hover:bg-cta-hover"
              >
                <Download className="size-3.5" />
                Download Official CV (PDF)
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent"
              >
                <Printer className="size-3.5" />
                Print Page
              </button>
            </div>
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

            {/* Professional Summary */}
            <section className="border-b border-border py-7">
              <h2 className="font-mono text-xs uppercase tracking-wide text-muted">
                Professional Summary
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink">
                Results-driven Full-Stack Web Developer, Website Manager, and Visual Graphic
                Designer with practical production experience delivering client websites, multi-role
                web applications, REST APIs, serverless Firebase platforms, and commercial visual
                branding. Proficient across React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS,
                Node.js, PHP, Laravel, PostgreSQL, MySQL/SQL, MongoDB, Firebase, Cloudinary, and
                Shopify — plus Adobe Photoshop for product campaigns, outdoor billboards, brand
                logos, and movie key art.
              </p>
            </section>

            {/* Core Technical Skills */}
            <section className="border-b border-border py-7">
              <h2 className="font-mono text-xs uppercase tracking-wide text-muted">
                Programming Languages, Technical &amp; Creative Skills
              </h2>
              <div className="mt-4 space-y-3.5">
                {SKILLS_MATRIX.map((group) => (
                  <div
                    key={group.category}
                    className="grid gap-1 sm:grid-cols-[165px_1fr] sm:items-baseline"
                  >
                    <span className="font-mono text-xs font-medium text-ink">
                      {group.category}
                    </span>
                    <p className="text-sm text-muted">{group.items.join(' · ')}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Client-Served Production Projects */}
            <section className="border-b border-border py-7">
              <h2 className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-accent">
                <BadgeCheck className="size-3.5" />
                Client-Served Production Projects
              </h2>
              <div className="mt-4 space-y-5">
                {clientProjects.map((p) => (
                  <div key={p.slug}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <Link
                        to={`/project/${p.slug}`}
                        className="group inline-flex items-center gap-1.5 text-base font-semibold text-ink hover:text-accent"
                      >
                        {p.title} — {p.subtitle}
                        <ArrowUpRight className="size-3.5 text-muted group-hover:text-accent print:hidden" />
                      </Link>
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs text-accent hover:underline"
                        >
                          {p.liveUrl.replace('https://', '')} · {p.year}
                        </a>
                      )}
                    </div>
                    <p className="mt-1 font-mono text-xs text-muted">
                      {p.techStack?.join(' · ')}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.summary}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Selected Platform Projects */}
            <section className="border-b border-border py-7">
              <h2 className="font-mono text-xs uppercase tracking-wide text-muted">
                Selected Full-Stack &amp; Platform Projects
              </h2>
              <div className="mt-4 space-y-5">
                {otherProjects.map((p) => (
                  <div key={p.slug}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <Link
                        to={`/project/${p.slug}`}
                        className="group inline-flex items-center gap-1.5 text-base font-semibold text-ink hover:text-accent"
                      >
                        {p.title} — {p.subtitle}
                        <ArrowUpRight className="size-3.5 text-muted group-hover:text-accent print:hidden" />
                      </Link>
                      <span className="font-mono text-xs text-muted">
                        {p.liveUrl ? `${p.liveUrl.replace('https://', '')} · ` : ''}
                        {p.year}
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

            {/* Spoken Languages & Strengths */}
            <section className="grid gap-6 pt-7 sm:grid-cols-2">
              <div>
                <h2 className="font-mono text-xs uppercase tracking-wide text-muted">
                  Spoken Languages
                </h2>
                <ul className="mt-3 space-y-1.5 text-sm text-ink">
                  {SPOKEN_LANGUAGES.map((l) => (
                    <li key={l.name}>
                      <span className="font-semibold">{l.name}:</span>{' '}
                      <span className="text-muted">{l.level}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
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
              </div>
            </section>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
