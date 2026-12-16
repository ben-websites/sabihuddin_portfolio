import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import {
  ArrowLeft,
  CheckCircle2,
  Code2,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Palette,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { auth } from '../firebase';
import { usePortfolio } from '../context/portfolioStore';
import { uploadImageToCloudinary } from '../services/cloudinaryService';
import {
  deleteGraphicsWork,
  deleteWebProject,
  fetchInquiries,
  updateInquiryStatus,
  upsertGraphicsWork,
  upsertWebProject,
} from '../services/firestoreService';
import { GRAPHICS_CATEGORIES } from '../data/portfolioData';
import { Reveal } from '../components/ui/MotionPrimitives';

function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function StudioPage() {
  const { webProjects, graphicsWorks, refreshPortfolio, source } = usePortfolio();
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState('projects');
  const [inquiries, setInquiries] = useState([]);
  const [statusMsg, setStatusMsg] = useState('');
  const [busy, setBusy] = useState(false);

  // Project form state
  const [projForm, setProjForm] = useState({
    title: '',
    subtitle: '',
    status: 'Shipped',
    badge: 'Full-Stack',
    category: 'Full-Stack Platform',
    year: '2026',
    summary: '',
    problem: '',
    solution: '',
    architecture: '',
    techStack: 'React, Firebase, Tailwind CSS',
    liveUrl: '',
    githubUrl: 'https://github.com/ben-websites',
    coverUrl: '',
  });
  const [projFile, setProjFile] = useState(null);

  // Graphics form state
  const [gfxForm, setGfxForm] = useState({
    title: '',
    subtitle: '',
    category: 'Product & Brand Posters',
    format: 'Social Poster (1:1)',
    year: '2026',
    tagline: '',
    designBrief: '',
    techniques: 'Photo Manipulation, Typography, Color Grading',
    tools: 'Adobe Photoshop',
    palette: '#111111, #2563EB, #FBFBFA',
  });
  const [gfxFile, setGfxFile] = useState(null);

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthChecked(true);
    });
  }, []);

  useEffect(() => {
    if (!user) return;
    fetchInquiries()
      .then(setInquiries)
      .catch(() => {});
  }, [user]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      setAuthError(err?.message || 'Sign-in failed. Check your Firebase Auth credentials.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSaveProject = async (e) => {
    e.preventDefault();
    if (!projForm.title.trim()) return;
    setBusy(true);
    setStatusMsg('');
    try {
      let coverUrl = projForm.coverUrl;
      if (projFile) {
        const up = await uploadImageToCloudinary(projFile, 'sabih-portfolio/projects');
        coverUrl = up.imageUrl;
      }
      const slug = slugify(projForm.title);
      await upsertWebProject(slug, {
        slug,
        title: projForm.title.trim(),
        subtitle: projForm.subtitle.trim(),
        status: projForm.status,
        badge: projForm.badge.trim() || projForm.status,
        category: projForm.category.trim(),
        year: projForm.year.trim(),
        summary: projForm.summary.trim(),
        problem: projForm.problem.trim(),
        solution: projForm.solution.trim(),
        architecture: projForm.architecture.trim(),
        techStack: projForm.techStack
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        liveUrl: projForm.liveUrl.trim(),
        githubUrl: projForm.githubUrl.trim(),
        coverUrl:
          coverUrl ||
          'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797418455/sabih-portfolio/projects/project-smartsociety.jpg',
        sortOrder: webProjects.length + 1,
        featured: true,
      });
      await refreshPortfolio();
      setProjFile(null);
      setProjForm({
        title: '',
        subtitle: '',
        status: 'Shipped',
        badge: 'Full-Stack',
        category: 'Full-Stack Platform',
        year: '2026',
        summary: '',
        problem: '',
        solution: '',
        architecture: '',
        techStack: 'React, Firebase, Tailwind CSS',
        liveUrl: '',
        githubUrl: 'https://github.com/ben-websites',
        coverUrl: '',
      });
      setStatusMsg('Project uploaded to Cloudinary & saved to Cloud Firestore!');
    } catch (err) {
      setStatusMsg(`Error: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const handleUploadGraphic = async (e) => {
    e.preventDefault();
    if (!gfxForm.title.trim() || !gfxFile) {
      setStatusMsg('Please provide an artwork title and choose an image file.');
      return;
    }
    setBusy(true);
    setStatusMsg('');
    try {
      const uploaded = await uploadImageToCloudinary(gfxFile, 'sabih-portfolio/graphics');
      const slug = slugify(gfxForm.title);
      await upsertGraphicsWork(slug, {
        slug,
        title: gfxForm.title.trim(),
        subtitle: gfxForm.subtitle.trim(),
        category: gfxForm.category,
        format: gfxForm.format.trim(),
        year: gfxForm.year.trim(),
        tagline: gfxForm.tagline.trim(),
        designBrief: gfxForm.designBrief.trim(),
        techniques: gfxForm.techniques
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        tools: gfxForm.tools
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        palette: gfxForm.palette
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        imageUrl: uploaded.imageUrl,
        width: uploaded.width,
        height: uploaded.height,
        sortOrder: graphicsWorks.length + 1,
        featured: false,
      });
      await refreshPortfolio();
      setGfxFile(null);
      setGfxForm({
        ...gfxForm,
        title: '',
        subtitle: '',
        tagline: '',
        designBrief: '',
      });
      setStatusMsg('Artwork uploaded to Cloudinary & published to Firestore!');
    } catch (err) {
      setStatusMsg(`Error: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const handleMarkShipped = async (proj) => {
    setBusy(true);
    try {
      const nextStatus = proj.status === 'Coming Soon' ? 'Shipped' : 'Coming Soon';
      await upsertWebProject(proj.slug, {
        ...proj,
        status: nextStatus,
        badge: nextStatus === 'Shipped' ? 'Shipped' : 'Coming Soon · Blueprint',
      });
      await refreshPortfolio();
      setStatusMsg(`Updated ${proj.title} status to "${nextStatus}".`);
    } catch (err) {
      setStatusMsg(`Error: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  if (!authChecked) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="size-6 animate-spin text-accent" />
      </div>
    );
  }

  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <Reveal>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="size-3.5" />
            Back to portfolio
          </Link>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-wash px-3 py-1 font-mono text-xs text-accent-deep">
                <Lock className="size-3" />
                Firebase Auth · Cloud Firestore · Cloudinary (Zero Express)
              </span>
              <h1 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink md:text-4xl">
                Portfolio Studio
              </h1>
              <p className="mt-1 text-sm text-muted">
                Active data source: <span className="font-mono text-ink">{source}</span> · Project{' '}
                <span className="font-mono text-ink">sabihuddin</span>
              </p>
            </div>

            {user && (
              <button
                type="button"
                onClick={() => signOut(auth)}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-ink hover:border-red-300 hover:text-red-600"
              >
                <LogOut className="size-3.5" />
                Sign out ({user.email})
              </button>
            )}
          </div>
        </Reveal>

        {!user ? (
          <Reveal delay={0.1}>
            <div className="mt-10 max-w-md rounded-2xl border border-border bg-surface p-6 md:p-8">
              <h2 className="text-lg font-semibold text-ink">Admin Sign In</h2>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Sign in with your Firebase Authentication email &amp; password for project{' '}
                <code className="font-mono text-ink">sabihuddin</code> to publish new web projects,
                upload posters directly to Cloudinary, and manage client inquiries.
              </p>

              <form onSubmit={handleLogin} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
                    Admin Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sabihuddin309@gmail.com"
                    className="w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
                  />
                </div>
                {authError && <p className="text-xs text-red-600">{authError}</p>}
                <button
                  type="submit"
                  disabled={authLoading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white hover:bg-black disabled:opacity-60"
                >
                  {authLoading && <Loader2 className="size-4 animate-spin" />}
                  Sign in to Studio
                </button>
              </form>
            </div>
          </Reveal>
        ) : (
          <div className="mt-8">
            {/* Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-border pb-4">
              {[
                { id: 'projects', label: `Web Projects (${webProjects.length})`, icon: Code2 },
                { id: 'graphics', label: `Graphics (${graphicsWorks.length})`, icon: Palette },
                { id: 'inquiries', label: `Inquiries (${inquiries.length})`, icon: Inbox },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                    tab === id
                      ? 'border-accent/40 bg-accent-wash text-accent-deep'
                      : 'border-border bg-surface text-muted hover:text-ink'
                  }`}
                >
                  <Icon className="size-4" />
                  {label}
                </button>
              ))}
            </div>

            {statusMsg && (
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-accent/25 bg-accent-wash px-4 py-3 text-xs font-medium text-accent-deep">
                <CheckCircle2 className="size-4 shrink-0" />
                {statusMsg}
              </div>
            )}

            {/* TAB 1: WEB PROJECTS */}
            {tab === 'projects' && (
              <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
                <form
                  onSubmit={handleSaveProject}
                  className="space-y-4 rounded-2xl border border-border bg-surface p-6"
                >
                  <h2 className="flex items-center gap-2 text-base font-semibold text-ink">
                    <Plus className="size-4 text-accent" />
                    Add Web Project (Cloudinary + Firestore)
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder="Project Title"
                      value={projForm.title}
                      onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
                      className="rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Subtitle"
                      value={projForm.subtitle}
                      onChange={(e) => setProjForm({ ...projForm, subtitle: e.target.value })}
                      className="rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
                    />
                    <select
                      value={projForm.status}
                      onChange={(e) => setProjForm({ ...projForm, status: e.target.value })}
                      className="rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
                    >
                      <option value="Shipped">Shipped</option>
                      <option value="UI Template">UI Template</option>
                      <option value="Coming Soon">Coming Soon</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Year (e.g. 2026)"
                      value={projForm.year}
                      onChange={(e) => setProjForm({ ...projForm, year: e.target.value })}
                      className="rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Summary"
                    value={projForm.summary}
                    onChange={(e) => setProjForm({ ...projForm, summary: e.target.value })}
                    className="w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Tech stack (comma separated)"
                    value={projForm.techStack}
                    onChange={(e) => setProjForm({ ...projForm, techStack: e.target.value })}
                    className="w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
                  />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="url"
                      placeholder="Live URL (optional)"
                      value={projForm.liveUrl}
                      onChange={(e) => setProjForm({ ...projForm, liveUrl: e.target.value })}
                      className="rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
                    />
                    <input
                      type="url"
                      placeholder="GitHub URL"
                      value={projForm.githubUrl}
                      onChange={(e) => setProjForm({ ...projForm, githubUrl: e.target.value })}
                      className="rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
                    />
                  </div>
                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-border bg-canvas px-3.5 py-3 text-xs text-muted hover:border-accent">
                    <Upload className="size-4 text-accent" />
                    <span>{projFile ? projFile.name : 'Upload cover image to Cloudinary'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setProjFile(e.target.files?.[0] || null)}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white hover:bg-black disabled:opacity-60"
                  >
                    {busy && <Loader2 className="size-4 animate-spin" />}
                    Publish Project
                  </button>
                </form>

                <div className="space-y-3">
                  {webProjects.map((p) => (
                    <div
                      key={p.slug}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">{p.title}</p>
                        <p className="font-mono text-xs text-muted">
                          {p.status} · {p.year}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleMarkShipped(p)}
                          className="rounded-full border border-border bg-canvas px-3 py-1 font-mono text-[11px] text-ink hover:border-accent/40 hover:text-accent"
                        >
                          {p.status === 'Coming Soon' ? 'Mark Shipped' : 'Set Upcoming'}
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteWebProject(p.slug);
                            await refreshPortfolio();
                          }}
                          aria-label={`Delete ${p.title}`}
                          className="rounded-full border border-border p-1.5 text-muted hover:border-red-300 hover:text-red-600"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: GRAPHICS GALLERY */}
            {tab === 'graphics' && (
              <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_1fr]">
                <form
                  onSubmit={handleUploadGraphic}
                  className="space-y-4 rounded-2xl border border-border bg-surface p-6"
                >
                  <h2 className="flex items-center gap-2 text-base font-semibold text-ink">
                    <Upload className="size-4 text-accent" />
                    Upload Poster / Logo / Movie Art to Cloudinary
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder="Artwork Title"
                      value={gfxForm.title}
                      onChange={(e) => setGfxForm({ ...gfxForm, title: e.target.value })}
                      className="rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Subtitle (e.g. Brand Poster)"
                      value={gfxForm.subtitle}
                      onChange={(e) => setGfxForm({ ...gfxForm, subtitle: e.target.value })}
                      className="rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
                    />
                    <select
                      value={gfxForm.category}
                      onChange={(e) => setGfxForm({ ...gfxForm, category: e.target.value })}
                      className="rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
                    >
                      {GRAPHICS_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      placeholder="Format (e.g. Theatrical 2:3)"
                      value={gfxForm.format}
                      onChange={(e) => setGfxForm({ ...gfxForm, format: e.target.value })}
                      className="rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Tagline (optional)"
                    value={gfxForm.tagline}
                    onChange={(e) => setGfxForm({ ...gfxForm, tagline: e.target.value })}
                    className="w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Design brief & Photoshop process"
                    value={gfxForm.designBrief}
                    onChange={(e) => setGfxForm({ ...gfxForm, designBrief: e.target.value })}
                    className="w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
                  />
                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-border bg-canvas px-3.5 py-3 text-xs text-muted hover:border-accent">
                    <Upload className="size-4 text-accent" />
                    <span>{gfxFile ? gfxFile.name : 'Choose JPG / PNG / WEBP artwork'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setGfxFile(e.target.files?.[0] || null)}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white hover:bg-black disabled:opacity-60"
                  >
                    {busy && <Loader2 className="size-4 animate-spin" />}
                    Upload &amp; Publish Artwork
                  </button>
                </form>

                <div className="grid max-h-[600px] grid-cols-2 gap-3 overflow-y-auto pr-1">
                  {graphicsWorks.map((g) => (
                    <div
                      key={g.slug}
                      className="rounded-xl border border-border bg-surface p-2"
                    >
                      <img
                        src={g.imageUrl}
                        alt={g.title}
                        className="aspect-square w-full rounded-lg object-cover"
                      />
                      <div className="mt-2 flex items-center justify-between gap-1 px-1">
                        <p className="truncate text-xs font-medium text-ink">{g.title}</p>
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteGraphicsWork(g.slug);
                            await refreshPortfolio();
                          }}
                          aria-label={`Delete ${g.title}`}
                          className="text-muted hover:text-red-600"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: INQUIRIES */}
            {tab === 'inquiries' && (
              <div className="mt-6 space-y-3">
                {inquiries.length === 0 ? (
                  <p className="rounded-2xl border border-border bg-surface p-6 text-sm text-muted">
                    No visitor inquiries yet. Messages submitted from the homepage contact form
                    will appear here in real time.
                  </p>
                ) : (
                  inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="rounded-2xl border border-border bg-surface p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-semibold text-ink">
                            {inq.name}{' '}
                            <span className="font-mono text-xs font-normal text-muted">
                              ({inq.email})
                            </span>
                          </h3>
                          <span className="font-mono text-[11px] text-accent">{inq.track}</span>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            const next = inq.status === 'reviewed' ? 'new' : 'reviewed';
                            await updateInquiryStatus(inq.id, next);
                            setInquiries((prev) =>
                              prev.map((x) => (x.id === inq.id ? { ...x, status: next } : x))
                            );
                          }}
                          className="rounded-full border border-border bg-canvas px-3 py-1 font-mono text-[11px] text-ink hover:border-accent"
                        >
                          Status: {inq.status || 'new'}
                        </button>
                      </div>
                      <p className="mt-3 text-sm text-muted">{inq.message}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
