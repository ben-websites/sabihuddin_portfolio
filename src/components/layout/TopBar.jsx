import { Link, useLocation } from 'react-router-dom';
import { Code2, Moon, Palette, Sun } from 'lucide-react';
import { useTheme } from '../../context/themeStore';

/**
 * Minimal frosted top bar with section links and a crisp Black/White theme switcher.
 */
export function TopBar() {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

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
    <header className="sticky top-0 z-40 border-b border-border/80 bg-surface/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-4 md:px-6">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-[-0.02em] text-ink transition-colors hover:text-accent"
        >
          <span className="flex size-6 items-center justify-center rounded-md bg-cta-bg font-mono text-[11px] font-semibold text-cta-fg">
            SU
          </span>
          <span className="hidden xs:inline sm:inline">Sabih Uddin</span>
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <nav aria-label="Primary sections" className="flex items-center gap-0.5 sm:gap-1">
            {links.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors duration-200 sm:px-3 sm:text-sm ${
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

          <div className="h-4 w-px bg-border" aria-hidden="true" />

          {/* Black & White Theme Switcher: Black half-moon in Light mode, White sun in Dark mode */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to White (Light) theme' : 'Switch to Black (Dark) theme'}
            title={isDark ? 'Switch to Light theme' : 'Switch to Dark theme'}
            className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-subtle transition-all duration-200 hover:border-accent/40 active:scale-[0.95]"
          >
            {isDark ? (
              <Sun className="size-4 text-white" strokeWidth={2} />
            ) : (
              <Moon className="size-4 fill-[#111111] text-[#111111]" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
