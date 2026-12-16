import { Mail, Phone } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';
import { usePortfolio } from '../../context/portfolioStore';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { profile } = usePortfolio();

  return (
    <footer className="border-t border-border bg-surface/75 py-8 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 sm:flex-row md:px-6">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="font-mono text-xs text-muted">
              {profile.fullName} © {CURRENT_YEAR}
            </p>
            <span className="text-border">·</span>
            <p className="font-mono text-xs text-muted">
              React · Firebase · Cloudinary
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[11px] text-muted sm:justify-start">
            <span>
              {profile.phones.map((p, i) => (
                <span key={p.display}>
                  {i > 0 && ' / '}
                  <a href={p.href} className="transition-colors hover:text-accent">
                    {p.display}
                  </a>
                </span>
              ))}
            </span>
            <span className="text-border">·</span>
            <span>
              {profile.emails.map((em, i) => (
                <span key={em}>
                  {i > 0 && ' / '}
                  <a href={`mailto:${em}`} className="transition-colors hover:text-accent">
                    {em}
                  </a>
                </span>
              ))}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted transition-colors duration-200 hover:text-accent"
          >
            <GitHubIcon className="size-[18px]" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted transition-colors duration-200 hover:text-accent"
          >
            <LinkedInIcon className="size-[18px]" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-muted transition-colors duration-200 hover:text-accent"
          >
            <Mail className="size-[18px]" />
          </a>
          <a
            href={`tel:${profile.phoneRaw}`}
            aria-label="Phone"
            className="text-muted transition-colors duration-200 hover:text-accent"
          >
            <Phone className="size-[18px]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
