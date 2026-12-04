import { Download, Github, Linkedin, Mail, RotateCcw } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer({ onReplayIntro }) {
  return (
    <footer
      className="border-t py-8"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p
            translate="no"
            className="font-display text-sm font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            {PROFILE.fullName}
          </p>
          <p
            className="mt-0.5 text-xs"
            style={{ color: 'var(--text-secondary)' }}
          >
            {PROFILE.neighborhood} · {PROFILE.phone}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-80"
            style={{ color: 'var(--text-secondary)' }}
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-80"
            style={{ color: 'var(--text-secondary)' }}
          >
            <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-80"
            style={{ color: 'var(--text-secondary)' }}
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Email</span>
          </a>

          <a
            href={PROFILE.cvPath}
            download="Ahmed_Mohamed_CV.pdf"
            className="inline-flex items-center gap-1.5 font-semibold transition-opacity hover:opacity-80"
            style={{ color: 'var(--accent)' }}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download CV</span>
          </a>

          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              className="btn-ghost inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Replay Intro</span>
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
