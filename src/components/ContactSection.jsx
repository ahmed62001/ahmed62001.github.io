import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = PROFILE.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p
            className="font-mono-tech text-xs font-semibold tracking-widest uppercase"
            style={{ color: 'var(--accent)' }}
          >
            04 · Direct Channels
          </p>
          <h2
            className="font-display mt-2.5 text-3xl font-extrabold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Let’s Connect
          </h2>
          <p
            className="mt-2.5 text-sm sm:text-base"
            style={{ color: 'var(--text-secondary)' }}
          >
            Open to Customer Service, Data Entry, IT / Technical Support, and Junior Software
            Engineering opportunities—remote or on-site, day or night shifts.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Primary LinkedIn CTA Card */}
          <div
            className="studio-card relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8 lg:col-span-7"
            style={{ borderColor: 'var(--border-strong)' }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full"
              style={{
                background: 'radial-gradient(circle, var(--spotlight) 0%, transparent 70%)',
              }}
            />

            <div className="relative">
              <span
                className="font-mono-tech inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--accent)',
                }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                  aria-hidden="true"
                />
                Fastest Response
              </span>

              <h3
                className="font-display mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl"
                style={{ color: 'var(--text-primary)' }}
              >
                Message Me Directly on LinkedIn
              </h3>
              <p
                className="mt-2.5 max-w-xl text-sm leading-relaxed sm:text-base"
                style={{ color: 'var(--text-secondary)' }}
              >
                Reach out on LinkedIn to discuss engineering projects, operational support roles, or
                technical collaboration.
              </p>
            </div>

            <div className="relative mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>Message on LinkedIn</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span translate="no">GitHub (@ahmed62001)</span>
              </a>
            </div>
          </div>

          {/* Secondary Direct Email & CV Card */}
          <div className="studio-card flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3
                className="font-display text-lg font-bold"
                style={{ color: 'var(--text-primary)' }}
              >
                Direct Email
              </h3>
              <p
                className="mt-1 text-sm"
                style={{ color: 'var(--text-secondary)' }}
              >
                Prefer email? Send a message or copy my address in one click.
              </p>

              <div
                className="mt-4 flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <a
                  href={`mailto:${PROFILE.email}`}
                  translate="no"
                  className="font-mono-tech inline-flex min-w-0 items-center gap-2 truncate text-xs font-medium underline-offset-4 hover:underline sm:text-sm"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Mail className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: copied ? 'var(--accent-soft)' : 'var(--bg-surface)',
                    borderColor: copied ? 'var(--accent)' : 'var(--border-strong)',
                    color: copied ? 'var(--accent)' : 'var(--text-primary)',
                  }}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>
            </div>

            <div
              className="border-t pt-5"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <p
                className="font-display text-sm font-bold"
                style={{ color: 'var(--text-primary)' }}
              >
                Resume / CV (PDF)
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <a
                  href={PROFILE.cvPath}
                  download="Ahmed_Mohamed_CV.pdf"
                  className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
                <a
                  href={PROFILE.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>View Resume</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
