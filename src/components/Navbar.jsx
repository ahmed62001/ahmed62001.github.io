import { useEffect, useState } from 'react';
import { Download, Github, Linkedin, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 lg:px-8">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div
        className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-3.5 py-2.5 backdrop-blur-xl transition-colors duration-200 sm:px-5"
        style={{
          backgroundColor: 'var(--nav-backdrop)',
          borderColor: scrolled ? 'var(--border-strong)' : 'var(--border-hairline)',
          boxShadow: scrolled ? 'var(--card-shadow)' : 'none',
        }}
      >
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 rounded-xl py-0.5 pr-2 text-left"
          aria-label="Ahmed Mohamed home"
        >
          <span
            translate="no"
            className="font-display relative inline-flex h-9 w-9 items-center justify-center rounded-xl border text-sm font-extrabold tracking-tight"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-strong)',
              color: 'var(--accent)',
            }}
          >
            {PROFILE.monogram}
          </span>
          <span className="flex flex-col">
            <span
              translate="no"
              className="font-display text-sm font-bold leading-tight tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              {PROFILE.name}
            </span>
            <span
              className="font-mono-tech text-[11px] leading-tight"
              style={{ color: 'var(--text-secondary)' }}
            >
              Cairo, EG
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-xl border p-1 md:flex"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                className="rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                  color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="btn-ghost inline-flex h-9 w-9 items-center justify-center rounded-xl"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="btn-ghost inline-flex h-9 w-9 items-center justify-center rounded-xl"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="btn-ghost inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl"
            style={{ color: 'var(--text-primary)' }}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={PROFILE.cvPath}
            download="Ahmed_Mohamed_CV.pdf"
            className="btn-primary inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="btn-ghost inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl"
            style={{ color: 'var(--text-primary)' }}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="btn-ghost inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl"
            style={{ color: 'var(--text-primary)' }}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="mx-auto mt-2 max-w-6xl rounded-2xl border p-4 shadow-xl md:hidden"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-strong)',
          }}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors"
                  style={{
                    backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                    color: isActive ? 'var(--accent)' : 'var(--text-primary)',
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div
            className="mt-4 flex flex-wrap items-center gap-2.5 border-t pt-4"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <a
              href={PROFILE.cvPath}
              download="Ahmed_Mohamed_CV.pdf"
              onClick={() => setMobileOpen(false)}
              className="btn-primary inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="btn-secondary inline-flex h-10 w-10 items-center justify-center rounded-xl"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="btn-secondary inline-flex h-10 w-10 items-center justify-center rounded-xl"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
