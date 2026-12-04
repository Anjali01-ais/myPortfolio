import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData, isPlaceholderUrl } from '../data/portfolioData';

interface FooterProps {
  onPlaceholderClick: (fieldLabel: string) => void;
}

export function Footer({ onPlaceholderClick }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSocialClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    url: string,
    fieldPath: string
  ) => {
    if (isPlaceholderUrl(url)) {
      e.preventDefault();
      onPlaceholderClick(fieldPath);
    }
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#09090b] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-sm font-medium text-zinc-200">
            Designed and built by Anjali Singh
          </p>
          <p className="mt-1 font-mono text-xs text-zinc-500">
            IIIT Lucknow &bull; B.Tech Information Technology
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={portfolioData.social.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) =>
              handleSocialClick(e, portfolioData.social.github, 'social.github')
            }
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-zinc-900/70 text-zinc-400 transition-colors hover:border-[#e2b96f]/40 hover:text-[#e2b96f]"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={portfolioData.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) =>
              handleSocialClick(
                e,
                portfolioData.social.linkedin,
                'social.linkedin'
              )
            }
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-zinc-900/70 text-zinc-400 transition-colors hover:border-[#e2b96f]/40 hover:text-[#e2b96f]"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <a
            href={`mailto:${portfolioData.contact.email}`}
            aria-label="Email Anjali Singh"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-zinc-900/70 text-zinc-400 transition-colors hover:border-[#e2b96f]/40 hover:text-[#e2b96f]"
          >
            <Mail className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-[#e2b96f]/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e2b96f]"
          >
            <ArrowUp className="h-3.5 w-3.5 text-[#e2b96f]" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
