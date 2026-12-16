import { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import {
  Home,
  Code2,
  Palette,
  FileText,
  Mail,
  UserCog,
  MoreHorizontal,
  X,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';
import { usePortfolio } from '../../context/portfolioStore';

function DockIcon({ mouseX, to, href, label, icon: Icon, active = false }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-120, 0, 120], [40, 56, 40]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 190, damping: 14 });

  const inner = (
    <motion.div
      ref={ref}
      style={{ width, height: width }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative flex aspect-square items-center justify-center rounded-full border transition-colors duration-200 ${
        active
          ? 'border-accent/40 bg-accent-wash text-accent'
          : 'border-border bg-subtle text-ink hover:border-accent/30 hover:text-accent'
      }`}
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.94 }}
            transition={{ duration: 0.14 }}
            className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink shadow-xs"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
      <Icon className="size-[18px]" strokeWidth={1.85} />
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
        {inner}
      </a>
    );
  }

  return (
    <Link to={to} aria-label={label}>
      {inner}
    </Link>
  );
}

export function FloatingDock() {
  const { pathname } = useLocation();
  const { profile } = usePortfolio();
  const mouseX = useMotionValue(Infinity);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/', label: 'Home', icon: Home, active: pathname === '/' },
    {
      to: '/web-development',
      label: 'Web Dev',
      icon: Code2,
      active: pathname.startsWith('/web-development') || pathname.startsWith('/project'),
    },
    {
      to: '/graphics',
      label: 'Graphics',
      icon: Palette,
      active: pathname.startsWith('/graphics'),
    },
    {
      to: '/resume',
      label: 'CV / Expertise',
      icon: FileText,
      active: pathname === '/resume',
    },
    {
      to: '/#contact',
      label: 'Contact',
      icon: Mail,
      active: false,
    },
  ];

  return (
    <>
      {/* Desktop Floating Dock (exact aayush-vaghela.vercel.app dock style) */}
      <nav
        aria-label="Site navigation"
        className="fixed bottom-6 left-1/2 z-50 hidden -translate-x-1/2 md:block"
      >
        <motion.div
          onMouseMove={(e) => mouseX.set(e.pageX)}
          onMouseLeave={() => mouseX.set(Infinity)}
          className="flex h-16 items-end gap-2 rounded-full border border-border bg-surface/85 px-3 pb-2.5 shadow-[0_4px_24px_rgba(0,0,0,0.08)] backdrop-blur-md"
        >
          <div className="flex items-end gap-2">
            {navItems.map((item) => (
              <DockIcon key={item.label} mouseX={mouseX} {...item} />
            ))}
          </div>

          <div className="mb-1.5 h-8 w-px bg-border" aria-hidden="true" />

          <div className="flex items-end gap-2">
            <DockIcon
              mouseX={mouseX}
              href={profile.github}
              label="GitHub"
              icon={GitHubIcon}
            />
            <DockIcon
              mouseX={mouseX}
              href={profile.linkedin}
              label="LinkedIn"
              icon={LinkedInIcon}
            />
            <DockIcon
              mouseX={mouseX}
              to="/admin"
              label="Admin Panel"
              icon={UserCog}
              active={pathname === '/admin'}
            />
          </div>
        </motion.div>
      </nav>

      {/* Mobile Floating Action Navigation */}
      <nav aria-label="Mobile navigation" className="fixed bottom-5 right-5 z-50 md:hidden">
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.18 }}
              className="mb-3 w-56 rounded-2xl border border-border bg-surface/95 p-2 shadow-lg backdrop-blur-md"
            >
              <div className="flex flex-col gap-1">
                {navItems.map(({ to, label, icon: Icon, active }) => (
                  <Link
                    key={label}
                    to={to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-accent-wash text-accent'
                        : 'text-ink hover:bg-subtle'
                    }`}
                  >
                    <Icon className="size-4" />
                    {label}
                  </Link>
                ))}
                <div className="my-1 h-px bg-border" />
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    pathname === '/admin'
                      ? 'bg-accent-wash text-accent'
                      : 'text-muted hover:bg-subtle hover:text-ink'
                  }`}
                >
                  <UserCog className="size-4" />
                  Admin Panel
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation"
          className="ml-auto flex size-12 items-center justify-center rounded-full border border-border bg-surface/95 text-ink shadow-md backdrop-blur-md active:scale-[0.97]"
        >
          {mobileOpen ? <X className="size-5" /> : <MoreHorizontal className="size-6" />}
        </button>
      </nav>
    </>
  );
}
