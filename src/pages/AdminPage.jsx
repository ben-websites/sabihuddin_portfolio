import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import {
  ArrowLeft,
  CheckCircle2,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Save,
  Upload,
  UserCog,
} from 'lucide-react';
import { auth } from '../firebase';
import { usePortfolio } from '../context/portfolioStore';
import { uploadImageToCloudinary } from '../services/cloudinaryService';
import {
  fetchInquiries,
  saveSiteProfile,
  updateInquiryStatus,
} from '../services/firestoreService';
import { Reveal } from '../components/ui/MotionPrimitives';

export function AdminPage() {
  const { profile, refreshPortfolio } = usePortfolio();
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState('profile');
  const [inquiries, setInquiries] = useState([]);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [feedback, setFeedback] = useState('');

  const [form, setForm] = useState(() => ({
    firstName: profile.firstName || '',
    lastName: profile.lastName || '',
    fullName: profile.fullName || '',
    headline: profile.headline || '',
    badgeText: profile.badgeText || 'Karachi, Pakistan · Web Dev & Graphic Design',
    location: profile.location || '',
    address: profile.address || '',
    phoneDisplay: profile.phoneDisplay || '',
    secondaryPhoneDisplay: profile.secondaryPhoneDisplay || '',
    email: profile.email || '',
    secondaryEmail: profile.secondaryEmail || '',
    github: profile.github || '',
    linkedin: profile.linkedin || '',
    shortBio: profile.shortBio || '',
    portraitUrl: profile.portraitUrl || '',
  }));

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
      setAuthError(err?.message || 'Sign-in failed. Please check your email and password.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handlePortraitChange = async (file) => {
    if (!file) return;
    setUploadingPhoto(true);
    setFeedback('');
    try {
      const up = await uploadImageToCloudinary(file, 'sabih-portfolio/profile');
      setForm((prev) => ({ ...prev, portraitUrl: up.imageUrl }));
      setFeedback('New portrait uploaded to Cloudinary — click Save Changes to publish.');
    } catch (err) {
      setFeedback(`Upload error: ${err.message}`);
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback('');
    try {
      await saveSiteProfile(form);
      await refreshPortfolio();
      setFeedback('Personal info saved to Cloud Firestore & updated across your portfolio!');
    } catch (err) {
      setFeedback(`Could not save: ${err.message}`);
    } finally {
      setSaving(false);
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
      <div className="mx-auto max-w-4xl px-4 md:px-6">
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
                Firebase Admin · Personal Info Manager
              </span>
              <h1 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink md:text-4xl">
                Admin Panel
              </h1>
              <p className="mt-1 text-sm text-muted">
                Update your contact details, bio, social links, or portrait photo anytime — saved
                directly to Cloud Firestore without Express.
              </p>
            </div>

            {user && (
              <button
                type="button"
                onClick={() => signOut(auth)}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-ink hover:border-red-400 hover:text-red-500"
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
                Sign in with your Firebase Auth admin account to edit your personal information and
                view visitor messages.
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
                {authError && <p className="text-xs text-red-500">{authError}</p>}
                <button
                  type="submit"
                  disabled={authLoading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cta-bg px-5 py-2.5 text-sm font-medium text-cta-fg hover:bg-cta-hover disabled:opacity-60"
                >
                  {authLoading && <Loader2 className="size-4 animate-spin" />}
                  Sign in
                </button>
              </form>
            </div>
          </Reveal>
        ) : (
          <div className="mt-8">
            {/* Simple 2-Tab Bar */}
            <div className="flex flex-wrap gap-2 border-b border-border pb-4">
              <button
                type="button"
                onClick={() => setTab('profile')}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                  tab === 'profile'
                    ? 'border-accent/40 bg-accent-wash text-accent-deep'
                    : 'border-border bg-surface text-muted hover:text-ink'
                }`}
              >
                <UserCog className="size-4" />
                Personal Info
              </button>
              <button
                type="button"
                onClick={() => setTab('inquiries')}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                  tab === 'inquiries'
                    ? 'border-accent/40 bg-accent-wash text-accent-deep'
                    : 'border-border bg-surface text-muted hover:text-ink'
                }`}
              >
                <Inbox className="size-4" />
                Messages ({inquiries.length})
              </button>
            </div>

            {feedback && (
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-accent/30 bg-accent-wash px-4 py-3 text-xs font-medium text-accent-deep">
                <CheckCircle2 className="size-4 shrink-0" />
                {feedback}
              </div>
            )}

            {/* TAB 1: PERSONAL INFO EDITOR */}
            {tab === 'profile' && (
              <form
                onSubmit={handleSaveProfile}
                className="mt-6 space-y-6 rounded-2xl border border-border bg-surface p-6 md:p-8"
              >
                {/* Portrait Row */}
                <div className="flex flex-wrap items-center gap-5 border-b border-border pb-6">
                  <img
                    src={form.portraitUrl}
                    alt={form.fullName}
                    className="size-20 rounded-2xl border border-border object-cover object-top"
                  />
                  <div>
                    <p className="text-sm font-semibold text-ink">Profile Portrait</p>
                    <p className="text-xs text-muted">
                      Uploads directly to your Cloudinary account (`sabih-portfolio/profile`).
                    </p>
                    <label className="mt-2.5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-canvas px-4 py-1.5 text-xs font-medium text-ink hover:border-accent/40 hover:text-accent">
                      {uploadingPhoto ? (
                        <Loader2 className="size-3.5 animate-spin" />
                      ) : (
                        <Upload className="size-3.5 text-accent" />
                      )}
                      {uploadingPhoto ? 'Uploading...' : 'Change Portrait'}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handlePortraitChange(e.target.files?.[0])}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                {/* Identity */}
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
                      First Name
                    </label>
                    <input
                      type="text"
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      className="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
                      Last Name (Shadow)
                    </label>
                    <input
                      type="text"
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                      className="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
                      Full Name (CV / Footer)
                    </label>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
                      Professional Headline
                    </label>
                    <input
                      type="text"
                      value={form.headline}
                      onChange={(e) => setForm({ ...form, headline: e.target.value })}
                      className="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
                      Hero Status Pill
                    </label>
                    <input
                      type="text"
                      value={form.badgeText}
                      onChange={(e) => setForm({ ...form, badgeText: e.target.value })}
                      className="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
                    />
                  </div>
                </div>

                {/* Contact Info */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
                      Primary Phone
                    </label>
                    <input
                      type="text"
                      value={form.phoneDisplay}
                      onChange={(e) => setForm({ ...form, phoneDisplay: e.target.value })}
                      className="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
                      Secondary Phone
                    </label>
                    <input
                      type="text"
                      value={form.secondaryPhoneDisplay}
                      onChange={(e) =>
                        setForm({ ...form, secondaryPhoneDisplay: e.target.value })
                      }
                      className="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
                      Primary Email
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
                      Secondary Email
                    </label>
                    <input
                      type="email"
                      value={form.secondaryEmail}
                      onChange={(e) => setForm({ ...form, secondaryEmail: e.target.value })}
                      className="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
                    />
                  </div>
                </div>

                {/* Location & Socials */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
                      City / Location
                    </label>
                    <input
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      className="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
                      Full Address (CV)
                    </label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      className="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
                      GitHub Profile URL
                    </label>
                    <input
                      type="url"
                      value={form.github}
                      onChange={(e) => setForm({ ...form, github: e.target.value })}
                      className="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
                      LinkedIn Profile URL
                    </label>
                    <input
                      type="url"
                      value={form.linkedin}
                      onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                      className="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
                    />
                  </div>
                </div>

                {/* Bio */}
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
                    Hero Bio
                  </label>
                  <textarea
                    rows={3}
                    value={form.shortBio}
                    onChange={(e) => setForm({ ...form, shortBio: e.target.value })}
                    className="w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-full bg-cta-bg px-6 py-2.5 text-sm font-medium text-cta-fg transition-colors hover:bg-cta-hover disabled:opacity-60"
                  >
                    {saving ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <Save className="size-4" />
                    )}
                    Save Personal Info
                  </button>
                </div>
              </form>
            )}

            {/* TAB 2: VISITOR MESSAGES */}
            {tab === 'inquiries' && (
              <div className="mt-6 space-y-3">
                {inquiries.length === 0 ? (
                  <p className="rounded-2xl border border-border bg-surface p-6 text-sm text-muted">
                    No messages yet. Contact inquiries submitted on your portfolio will appear here.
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
