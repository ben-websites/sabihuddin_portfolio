import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  Code2,
  Download,
  Globe,
  Loader2,
  Mail,
  Palette,
  Phone,
  Send,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERTISE_PILLARS,
  PROGRAMMING_LANGUAGES,
  SKILLS_MATRIX,
  SPOKEN_LANGUAGES,
  STRENGTHS,
} from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from '../components/ui/BrandIcons';
import { usePortfolio } from '../context/portfolioStore';
import {
  LineShadowText,
  PointerHighlight,
  Reveal,
} from '../components/ui/MotionPrimitives';
import { submitInquiry } from '../services/firestoreService';

function StatusBadge({ status, badge, client }) {
  if (client) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-accent-wash px-2.5 py-0.5 font-mono text-xs font-medium text-accent-deep">
        <BadgeCheck className="size-3" />
        {badge || 'Client Served · Live'}
      </span>
    );
  }
  if (status === 'Coming Soon') {
    return (
      <span className="rounded-full border border-accent/25 bg-accent-wash px-2.5 py-0.5 font-mono text-xs text-accent-deep">
        {badge || 'Coming Soon'}
      </span>
    );
  }
  return (
    <span className="rounded-full bg-accent-wash px-2.5 py-0.5 font-mono text-xs text-accent-deep">
      {badge || status}
    </span>
  );
}

export function HomePage() {
  const { profile, webProjects, graphicsWorks } = usePortfolio();

  const [form, setForm] = useState({
    name: '',
    email: '',
    track: 'Web Development',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  // Separate real client-served projects first, then platform builds & upcoming
  const clientProjects = webProjects.filter(
    (p) =>
      p.isClientProject ||
      p.slug === 'tawakkal-engineering' ||
      p.slug === 'pak-sheerazi'
  );
  const clientSlugs = new Set(clientProjects.map((p) => p.slug));
  const otherProjects = webProjects.filter((p) => !clientSlugs.has(p.slug));
  const highlightedBuilds = otherProjects.slice(0, 2); // Sports Hub & SmartSociety
  const moreBuilds = otherProjects.slice(2); // Ben's Store, EventSphere, TechGrid, Upcoming

  const featuredMovies = graphicsWorks
    .filter((g) => g.category === 'Movie Posters')
    .slice(0, 3);
  const featuredBillboards = graphicsWorks
    .filter((g) => g.category === 'Outdoor Billboards')
    .slice(0, 2);
  const featuredPosters = graphicsWorks
    .filter((g) => g.category === 'Product & Brand Posters')
    .slice(0, 4);

  const handleInquiry = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFormError('Please fill in your name, email, and project message.');
      return;
    }
    setSubmitting(true);
    try {
      await submitInquiry(form);
      setSubmitted(true);
      setForm({ name: '', email: '', track: 'Web Development', message: '' });
    } catch {
      setFormError(
        'Could not save right now — feel free to email sabihuddin309@gmail.com directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section
        id="top"
        className="relative flex min-h-[calc(100dvh-3.5rem)] items-center overflow-hidden"
      >
        <div className="mx-auto w-full max-w-5xl px-4 pt-12 pb-20 md:px-6 md:pt-16 md:pb-24">
          <div className="grid items-center gap-12 lg:grid-cols-[7fr_5fr]">
            <div>
              <Reveal>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 font-mono text-xs text-muted">
                  <span className="size-1.5 rounded-full bg-accent" />
                  {profile.badgeText || `${profile.location} · Web Dev & Graphic Design`}
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-6xl">
                  Hi, I&apos;m {profile.firstName}{' '}
                  <LineShadowText text={profile.lastName} shadowColor="#2563EB" />
                </h1>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-muted md:text-lg">
                  {profile.shortBio}
                </p>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={profile.cvPdfUrl || '/Sabih_Uddin_Qureshi_CV.pdf'}
                    download="Sabih_Uddin_Qureshi_CV.pdf"
                    className="group flex items-center gap-2 rounded-full bg-cta-bg py-2.5 pl-6 pr-2.5 text-sm font-medium text-cta-fg transition-colors duration-200 hover:bg-cta-hover active:scale-[0.98]"
                  >
                    Download CV (PDF)
                    <span className="flex size-7 items-center justify-center rounded-full bg-current/15 transition-transform duration-200 group-hover:translate-y-0.5">
                      <Download className="size-3.5" />
                    </span>
                  </a>

                  <Link
                    to="/web-development"
                    className="group flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent/40 hover:text-accent active:scale-[0.98]"
                  >
                    <Code2 className="size-4 text-accent" />
                    Web Projects
                  </Link>

                  <Link
                    to="/graphics"
                    className="group flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent/40 hover:text-accent active:scale-[0.98]"
                  >
                    <Palette className="size-4 text-accent" />
                    Graphics
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.14} className="justify-self-center lg:justify-self-end">
              <div className="relative">
                <div className="rounded-[20px] border border-border bg-surface/80 p-1.5 backdrop-blur-sm">
                  <img
                    src={profile.portraitUrl}
                    alt={`Portrait of ${profile.fullName}`}
                    width={288}
                    height={320}
                    className="h-64 w-56 rounded-2xl border border-border object-cover object-top md:h-80 md:w-72"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. ABOUT ME & CORE EXPERTISE */}
      <section id="about" className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-wide text-accent">
              Profile &amp; Background
            </p>
            <h2 className="mt-1 text-3xl font-semibold tracking-[-0.02em] text-ink md:text-4xl">
              About me
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
              <div className="space-y-4 text-base leading-relaxed text-muted">
                <p>
                  I&apos;m <strong className="font-semibold text-ink">{profile.fullName}</strong>, a
                  Karachi-based Full-Stack Web Developer, Website Manager, and Adobe Photoshop
                  Designer currently pursuing my{' '}
                  <span className="font-medium text-ink">BS in Computer Science</span> at Dawood
                  University of Engineering &amp; Technology alongside a{' '}
                  <span className="font-medium text-ink">Diploma in Software Engineering</span> at
                  Aptech Shahrah-e-Faisal.
                </p>
                <p>
                  I deliver{' '}
                  <PointerHighlight>
                    production client websites &amp; visual brand systems
                  </PointerHighlight>{' '}
                  from start to finish — handling responsive React UI, database design (Firebase
                  Firestore, PostgreSQL, MongoDB, MySQL), REST APIs, Shopify e-commerce operations,
                  accounts-aware admin workflows, and commercial graphic design.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-surface/90 p-5 backdrop-blur-xs">
                <p className="font-mono text-xs uppercase tracking-wide text-muted">
                  Quick Snapshot
                </p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex items-baseline justify-between gap-3 border-b border-border/70 pb-2.5">
                    <dt className="font-mono text-xs text-muted">Location</dt>
                    <dd className="font-medium text-ink">{profile.location}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-border/70 pb-2.5">
                    <dt className="font-mono text-xs text-muted">Disciplines</dt>
                    <dd className="font-medium text-ink">Full-Stack Dev · Graphics</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-border/70 pb-2.5">
                    <dt className="font-mono text-xs text-muted">Client Delivery</dt>
                    <dd className="font-medium text-accent">Tawakkal · Pak Sheerazi</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="font-mono text-xs text-muted">Education</dt>
                    <dd className="font-medium text-ink">BSCS (DUET) · Aptech</dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.09}>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {profile.stats.map((stat) => (
                <span
                  key={stat}
                  className="rounded-full border border-border bg-surface px-4 py-1.5 font-mono text-xs text-muted"
                >
                  {stat}
                </span>
              ))}
            </div>
          </Reveal>

          {/* 4-Card Core Expertise Pillars */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {EXPERTISE_PILLARS.map((item, idx) => (
              <Reveal key={item.code} delay={0.04 * idx}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface/92 p-6 backdrop-blur-xs transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-accent/35 hover:shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
                  <div>
                    <span className="font-mono text-xs font-medium text-accent">
                      EXPERTISE {item.code}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.summary}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border bg-canvas px-2.5 py-0.5 font-mono text-[11px] text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROGRAMMING LANGUAGES, SKILLS, SPOKEN LANGUAGES & STRENGTHS (BEFORE PROJECTS) */}
      <section id="skills" className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-wide text-accent">
              Technical &amp; Creative Stack
            </p>
            <h2 className="mt-1 text-3xl font-semibold tracking-[-0.02em] text-ink md:text-4xl">
              Languages, skills &amp; tools
            </h2>
          </Reveal>

          {/* Programming & Markup Languages Grid */}
          <Reveal delay={0.05}>
            <div className="mt-8">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-muted">
                <Terminal className="size-3.5 text-accent" />
                Programming &amp; Query Languages
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {PROGRAMMING_LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-2xl border border-border bg-surface/92 p-4 backdrop-blur-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-accent-wash px-2 py-0.5 font-mono text-[10px] font-medium text-accent-deep">
                        {lang.level}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-sm font-semibold text-ink">{lang.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{lang.focus}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Full Categorized Skills Matrix */}
          <Reveal delay={0.08}>
            <div className="mt-10 space-y-5 rounded-2xl border border-border bg-surface/90 p-6 backdrop-blur-xs md:p-7">
              {SKILLS_MATRIX.map((row) => (
                <div
                  key={row.category}
                  className="grid gap-2 border-b border-border/60 pb-4 last:border-b-0 last:pb-0 md:grid-cols-[170px_1fr] md:items-baseline"
                >
                  <span className="font-mono text-xs uppercase tracking-wide text-muted">
                    {row.category}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {row.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-border bg-canvas px-3.5 py-1 text-sm text-ink transition-colors duration-200 hover:border-accent/40 hover:text-accent"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Spoken Languages + Core Strengths Row */}
          <Reveal delay={0.11}>
            <div className="mt-6 grid gap-4 md:grid-cols-[1fr_1.7fr]">
              <div className="rounded-2xl border border-border bg-surface/90 p-5 backdrop-blur-xs">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-muted">
                  <Globe className="size-3.5 text-accent" />
                  Spoken Languages
                </div>
                <div className="mt-4 space-y-3">
                  {SPOKEN_LANGUAGES.map((sl) => (
                    <div
                      key={sl.name}
                      className="flex items-center justify-between rounded-xl border border-border bg-canvas px-3.5 py-2.5"
                    >
                      <span className="text-sm font-semibold text-ink">{sl.name}</span>
                      <span className="font-mono text-xs text-muted">{sl.level}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-surface/90 p-5 backdrop-blur-xs">
                <p className="font-mono text-xs uppercase tracking-wide text-muted">
                  Professional Strengths
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {STRENGTHS.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-border bg-canvas px-3.5 py-1 text-xs text-ink"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. PROJECTS SECTION — CLIENT-SERVED FIRST (TAWAKKAL ENGINEERING & PAK SHEERAZI), THEN OTHERS */}
      <section id="work" className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wide text-accent">
                  Section 01 · Web Development
                </p>
                <h2 className="mt-1 text-3xl font-semibold tracking-[-0.02em] text-ink md:text-4xl">
                  Client-served projects
                </h2>
                <p className="mt-2 max-w-[62ch] text-sm text-muted">
                  Real production websites designed, engineered, and deployed for Karachi
                  businesses — shown with their live original interfaces.
                </p>
              </div>
              <Link
                to="/web-development"
                className="group flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent"
              >
                All {webProjects.length} projects
                <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>

          {/* TWO FLAGSHIP CLIENT-SERVED PROJECTS: TAWAKKAL ENGINEERING & PAK SHEERAZI */}
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {clientProjects.map((proj, idx) => (
              <Reveal key={proj.slug} delay={0.06 * idx} className="group min-w-0">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-accent/25 bg-surface p-5 shadow-[0_2px_12px_rgba(37,99,235,0.04)] transition-[transform,box-shadow,border-color] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:border-accent/45 group-hover:shadow-[0_6px_22px_rgba(37,99,235,0.08)]">
                  <div>
                    <Link
                      to={`/project/${proj.slug}`}
                      className="relative mb-5 block aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-canvas"
                    >
                      <img
                        src={proj.coverUrl}
                        alt={`${proj.title} live website UI`}
                        loading="lazy"
                        className="size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </Link>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <StatusBadge status={proj.status} badge={proj.badge} client />
                      <span className="font-mono text-xs text-muted">{proj.year}</span>
                    </div>

                    <Link to={`/project/${proj.slug}`}>
                      <h3 className="mt-3 text-xl font-semibold text-ink transition-colors hover:text-accent">
                        {proj.title}
                      </h3>
                    </Link>
                    <p className="text-xs font-medium text-accent">{proj.subtitle}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">{proj.summary}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-border/70">
                    <p className="font-mono text-[11px] text-muted">
                      {proj.techStack?.slice(0, 4).join('  ·  ')}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <Link
                        to={`/project/${proj.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-ink hover:text-accent"
                      >
                        Read case study →
                      </Link>
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-cta-bg px-3.5 py-1.5 text-xs font-medium text-cta-fg transition-colors hover:bg-cta-hover"
                        >
                          Visit live site
                          <ArrowUpRight className="size-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* PLATFORM BUILDS & OTHER PROJECTS (SPORTS HUB, SMARTSOCIETY, BEN'S STORE, ETC.) */}
          <div className="mt-14">
            <Reveal>
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
                    Platform builds &amp; upcoming systems
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    Full-stack multi-role platforms, storefronts, and upcoming engineering
                    blueprints.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Featured 2-col row: Sports Hub & SmartSociety */}
            <div className="grid gap-4 md:grid-cols-2">
              {highlightedBuilds.map((proj, idx) => (
                <Reveal key={proj.slug} delay={0.05 * idx} className="group min-w-0">
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-[transform,box-shadow] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
                    <div>
                      <Link
                        to={`/project/${proj.slug}`}
                        className="relative mb-4 block aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-canvas"
                      >
                        <img
                          src={proj.coverUrl}
                          alt={proj.title}
                          loading="lazy"
                          className="size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </Link>
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          to={`/project/${proj.slug}`}
                          className="text-lg font-semibold text-ink hover:text-accent"
                        >
                          {proj.title}
                        </Link>
                        <StatusBadge status={proj.status} badge={proj.badge} />
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{proj.summary}</p>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
                      <Link
                        to={`/project/${proj.slug}`}
                        className="font-mono text-xs text-muted hover:text-ink"
                      >
                        Case study →
                      </Link>
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-accent-wash px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent-deep hover:underline"
                        >
                          Live site
                          <ArrowUpRight className="size-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Compact grid for Ben's Store, EventSphere, TechGrid, Computer Lab, Cricket Sim */}
            {moreBuilds.length > 0 && (
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {moreBuilds.map((proj, idx) => (
                  <Reveal key={proj.slug} delay={0.04 * idx} className="group">
                    <Link
                      to={`/project/${proj.slug}`}
                      className="flex h-full flex-col rounded-2xl border border-border bg-surface p-4 transition-[transform,box-shadow] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
                    >
                      <div className="relative mb-3.5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-canvas">
                        <img
                          src={proj.coverUrl}
                          alt={proj.title}
                          loading="lazy"
                          className="size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        {proj.status === 'Coming Soon' && (
                          <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-border bg-surface/95 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent-deep backdrop-blur-sm">
                            <Sparkles className="size-3" />
                            Coming Soon
                          </span>
                        )}
                      </div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-base font-semibold text-ink group-hover:text-accent">
                          {proj.title}
                        </h4>
                        <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted group-hover:text-accent" />
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">{proj.summary}</p>
                      <p className="mt-auto pt-3 font-mono text-[11px] text-muted">
                        {proj.techStack?.slice(0, 3).join('  ·  ')}
                      </p>
                    </Link>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. SECTION 02 PREVIEW — GRAPHIC DESIGN, POSTERS, BILLBOARDS & MOVIE KEY ART */}
      <section id="graphics-preview" className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wide text-accent">
                  Section 02 · Graphic Design &amp; Photoshop
                </p>
                <h2 className="mt-1 text-3xl font-semibold tracking-[-0.02em] text-ink md:text-4xl">
                  Posters, billboards &amp; movie key art
                </h2>
              </div>
              <Link
                to="/graphics"
                className="group flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent"
              >
                View full gallery ({graphicsWorks.length})
                <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>

          {/* Theatrical Movie Posters Strip */}
          <div className="mt-8">
            <Reveal>
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wide text-muted">
                  Cinematic Movie Posters
                </span>
                <Link
                  to="/graphics?category=Movie+Posters"
                  className="font-mono text-xs text-accent hover:underline"
                >
                  All 5 films →
                </Link>
              </div>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-3">
              {featuredMovies.map((art, i) => (
                <Reveal key={art.slug} delay={0.05 * i} className="group">
                  <Link
                    to={`/graphics/${art.slug}`}
                    className="block overflow-hidden rounded-2xl border border-border bg-surface p-2.5 transition-[transform,box-shadow] duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[0_2px_12px_rgba(0,0,0,0.05)]"
                  >
                    <div className="aspect-[2/3] overflow-hidden rounded-xl border border-border bg-ink">
                      <img
                        src={art.imageUrl}
                        alt={art.title}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="px-1.5 pt-3 pb-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-ink">{art.title}</h3>
                        <span className="font-mono text-[11px] text-muted">{art.year}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-muted">{art.subtitle}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Outdoor Billboards Strip */}
          <div className="mt-8">
            <Reveal>
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wide text-muted">
                  Outdoor Billboard Campaigns
                </span>
                <Link
                  to="/graphics?category=Outdoor+Billboards"
                  className="font-mono text-xs text-accent hover:underline"
                >
                  All 5 billboards →
                </Link>
              </div>
            </Reveal>
            <div className="grid gap-4 md:grid-cols-2">
              {featuredBillboards.map((art, i) => (
                <Reveal key={art.slug} delay={0.05 * i} className="group">
                  <Link
                    to={`/graphics/${art.slug}`}
                    className="block overflow-hidden rounded-2xl border border-border bg-surface p-2.5 transition-[transform,box-shadow] duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[0_2px_12px_rgba(0,0,0,0.05)]"
                  >
                    <div className="aspect-[16/10] overflow-hidden rounded-xl border border-border bg-canvas">
                      <img
                        src={art.imageUrl}
                        alt={art.title}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between px-1.5 pt-3 pb-1">
                      <div>
                        <h3 className="text-sm font-semibold text-ink">{art.title}</h3>
                        <p className="text-xs text-muted">{art.subtitle}</p>
                      </div>
                      <span className="rounded-full bg-accent-wash px-2.5 py-0.5 font-mono text-[11px] text-accent-deep">
                        OOH
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Product & Brand Posters Strip */}
          <div className="mt-8">
            <Reveal>
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wide text-muted">
                  Product, Brand &amp; Logo Posters
                </span>
                <Link
                  to="/graphics?category=Product+%26+Brand+Posters"
                  className="font-mono text-xs text-accent hover:underline"
                >
                  All 10 posters →
                </Link>
              </div>
            </Reveal>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {featuredPosters.map((art, i) => (
                <Reveal key={art.slug} delay={0.04 * i} className="group">
                  <Link
                    to={`/graphics/${art.slug}`}
                    className="block overflow-hidden rounded-2xl border border-border bg-surface p-2 transition-[transform,box-shadow] duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[0_2px_10px_rgba(0,0,0,0.05)]"
                  >
                    <div className="aspect-square overflow-hidden rounded-xl border border-border bg-canvas">
                      <img
                        src={art.imageUrl}
                        alt={art.title}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="px-1 pt-2.5 pb-1">
                      <h3 className="truncate text-sm font-semibold text-ink">{art.title}</h3>
                      <p className="truncate text-xs text-muted">{art.subtitle}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. EDUCATION & CERTIFICATIONS */}
      <section id="background" className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="text-3xl font-semibold tracking-[-0.02em] text-ink md:text-4xl">
                Education &amp; certifications
              </h2>
              <div className="flex items-center gap-4">
                <a
                  href={profile.cvPdfUrl || '/Sabih_Uddin_Qureshi_CV.pdf'}
                  download="Sabih_Uddin_Qureshi_CV.pdf"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                >
                  <Download className="size-3.5" />
                  Download PDF CV
                </a>
                <Link
                  to="/resume"
                  className="group flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"
                >
                  Online CV
                  <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-surface/90 backdrop-blur-xs">
              {EDUCATION.map((edu, idx) => (
                <div
                  key={edu.degree}
                  className={`grid items-baseline gap-2 px-5 py-5 transition-colors duration-200 hover:bg-subtle/60 md:grid-cols-[1.5fr_1.6fr_auto_auto] md:gap-4 ${
                    idx < EDUCATION.length - 1 ? 'border-b border-border' : ''
                  }`}
                >
                  <h3 className="text-base font-semibold text-ink">{edu.degree}</h3>
                  <p className="text-sm text-muted">{edu.institution}</p>
                  <span className="font-mono text-xs text-muted">{edu.period}</span>
                  <span className="w-max rounded-full bg-accent-wash px-2.5 py-0.5 font-mono text-xs text-accent-deep md:justify-self-end">
                    {edu.tag}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8">
              <p className="mb-3 font-mono text-xs uppercase tracking-wide text-muted">
                Courses &amp; Technical Certifications
              </p>
              <div className="overflow-hidden rounded-2xl border border-border bg-surface/90 backdrop-blur-xs">
                {CERTIFICATIONS.map((cert, idx) => (
                  <div
                    key={cert.title}
                    className={`grid items-baseline gap-1.5 px-5 py-4 transition-colors duration-200 hover:bg-subtle/60 md:grid-cols-[95px_1.5fr_1.2fr_auto] md:gap-4 ${
                      idx < CERTIFICATIONS.length - 1 ? 'border-b border-border' : ''
                    }`}
                  >
                    <span className="font-mono text-xs uppercase text-muted">
                      {cert.year}
                    </span>
                    <h4 className="text-sm font-semibold text-ink">{cert.title}</h4>
                    <p className="text-sm text-muted">{cert.provider}</p>
                    <span className="flex flex-wrap gap-1.5 md:justify-end">
                      {cert.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-accent-wash px-2 py-0.5 font-mono text-xs text-accent-deep"
                        >
                          {t}
                        </span>
                      ))}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. CONTACT SECTION */}
      <section id="contact" className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <h2 className="text-3xl font-semibold tracking-[-0.02em] text-ink md:text-4xl">
                  Let&apos;s build something.
                </h2>
              </Reveal>
              <Reveal delay={0.05}>
                <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted">
                  Based in {profile.location}, collaborating everywhere. Whether you need a
                  full-stack web platform, website management, Shopify store, or high-impact
                  posters, billboards, and movie key art — send a note.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2.5 rounded-full bg-cta-bg px-6 py-3 text-sm font-medium text-cta-fg transition-colors duration-200 hover:bg-cta-hover active:scale-[0.98]"
                  >
                    <Mail className="size-4" />
                    Say hello
                  </a>
                  {profile.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-3 font-mono text-xs text-ink transition-colors hover:border-accent/40 hover:text-accent"
                    >
                      <Phone className="size-3.5 text-accent" />
                      {phone.display}
                    </a>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.14}>
                <div className="mt-6 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    {profile.emails.map((em) => (
                      <a
                        key={em}
                        href={`mailto:${em}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
                      >
                        <Mail className="size-3.5 text-accent" />
                        {em}
                      </a>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 pt-1">
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="text-muted transition-colors hover:text-accent"
                    >
                      <GitHubIcon className="size-5" />
                    </a>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="text-muted transition-colors hover:text-accent"
                    >
                      <LinkedInIcon className="size-5" />
                    </a>
                    <span className="font-mono text-xs text-muted">{profile.location}</span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Direct Cloud Firestore Inquiry Card */}
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-border bg-surface p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-ink">Send a project brief</h3>
                  <span className="rounded-full bg-accent-wash px-2.5 py-0.5 font-mono text-[11px] text-accent-deep">
                    Synced via Firebase
                  </span>
                </div>

                {submitted ? (
                  <div className="mt-6 rounded-xl border border-accent/25 bg-accent-wash/60 p-5">
                    <div className="flex items-center gap-2.5 text-accent-deep">
                      <CheckCircle2 className="size-5" />
                      <p className="text-sm font-semibold">Message saved to Firestore!</p>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      Thanks for reaching out. Sabih will review your inquiry shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-4 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-ink hover:border-accent/40"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquiry} className="mt-5 space-y-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Ali Raza"
                          className="w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
                          Email
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@domain.com"
                          className="w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-muted">
                        Interested In
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {['Web Development', 'Graphic Design', 'Both / Website Management'].map(
                          (opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setForm({ ...form, track: opt })}
                              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                                form.track === opt
                                  ? 'border-accent/40 bg-accent-wash text-accent-deep'
                                  : 'border-border bg-canvas text-muted hover:text-ink'
                              }`}
                            >
                              {opt}
                            </button>
                          )
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
                        Project Details
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell me about the web app, e-commerce site, or poster/brand campaign you have in mind..."
                        className="w-full resize-none rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent"
                      />
                    </div>

                    {formError && <p className="text-xs text-red-600">{formError}</p>}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cta-bg px-5 py-2.5 text-sm font-medium text-cta-fg transition-colors hover:bg-cta-hover disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="size-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="size-3.5" />
                          Send Inquiry
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
