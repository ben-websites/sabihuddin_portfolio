import { Mail, Phone } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';
import { PROFILE } from '../../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 sm:flex-row md:px-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="font-mono text-xs text-muted">
            Sabih Uddin Qureshi © {CURRENT_YEAR}
          </p>
          <span className="text-border">·</span>
          <p className="font-mono text-xs text-muted">
            React · Firebase · Cloudinary
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted transition-colors duration-200 hover:text-accent"
          >
            <GitHubIcon className="size-[18px]" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted transition-colors duration-200 hover:text-accent"
          >
            <LinkedInIcon className="size-[18px]" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="text-muted transition-colors duration-200 hover:text-accent"
          >
            <Mail className="size-[18px]" />
          </a>
          <a
            href={`tel:${PROFILE.phoneRaw}`}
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
