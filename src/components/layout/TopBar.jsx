import { Link, useLocation } from 'react-router-dom';
import { Code2, Palette } from 'lucide-react';

/**
 * Minimal top bar giving effortless switching between Home, Web Development, Graphics Design & CV
 * while preserving the airy editorial canvas of aayush-vaghela.vercel.app.
 */
export function TopBar() {
  const { pathname } = useLocation();

  const links = [
    { to: '/', label: 'Overview', active: pathname === '/' },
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
    { to: '/resume', label: 'CV', active: pathname === '/resume' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-canvas/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 md:px-6">
        <Link
          to="/"
          className="flex items-center gap-2 text-sm font-semibold tracking-[-0.02em] text-ink transition-colors hover:text-accent"
        >
          <span className="flex size-6 items-center justify-center rounded-md bg-ink font-mono text-[11px] font-semibold text-white">
            SU
          </span>
          <span>Sabih Uddin</span>
        </Link>

        <nav aria-label="Primary sections" className="flex items-center gap-1 sm:gap-1.5">
          {links.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-200 sm:text-sm ${
                item.active
                  ? 'bg-accent-wash text-accent-deep'
                  : 'text-muted hover:bg-subtle hover:text-ink'
              }`}
            >
              {item.icon && <item.icon className="hidden size-3.5 sm:inline-block" />}
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
