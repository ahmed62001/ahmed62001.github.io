import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  ExternalLink,
  Linkedin,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Hero({ githubStats, introActive }) {
  const [avatarError, setAvatarError] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 30, active: false });

  const statItems = PROFILE.stats.map((item) =>
    item.key === 'publicRepos'
      ? { ...item, value: String(githubStats?.publicRepos ?? item.value) }
      : item
  );

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  return (
    <section
      id="top"
      onMouseMove={handlePointerMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className="architectural-grid relative overflow-hidden border-b"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      {/* Ambient studio radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: spotlight.active
            ? `radial-gradient(560px circle at ${spotlight.x}% ${spotlight.y}%, var(--spotlight), transparent 70%)`
            : 'radial-gradient(640px circle at 25% 18%, var(--spotlight), transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8 lg:pt-20 lg:pb-28">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={introActive ? { opacity: 0, y: 18 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <span
                className="font-mono-tech inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                  aria-hidden="true"
                />
                {PROFILE.roleLine}
              </span>

              <span
                className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium"
                style={{
                  backgroundColor: 'var(--warm-soft)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--warm)',
                }}
              >
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>8 Live Demos</span>
              </span>
            </div>

            <h1
              className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05]"
              style={{ color: 'var(--text-primary)' }}
            >
              {PROFILE.headline}
            </h1>

            <p
              className="mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--text-secondary)' }}
            >
              {PROFILE.summaryLead}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>Message on LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.cvPath}
                download="Ahmed_Mohamed_CV.pdf"
                className="btn-ghost inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </motion.div>

          {/* Studio Dossier Card Right Column */}
          <motion.aside
            initial={{ opacity: 0, y: 22 }}
            animate={introActive ? { opacity: 0, y: 22 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Profile dossier"
            className="lg:col-span-5"
          >
            <div className="studio-card relative overflow-hidden rounded-2xl p-5 sm:p-6">
              {/* Top emerald accent hairline */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px]"
                style={{
                  background: 'linear-gradient(90deg, var(--accent) 0%, var(--warm) 100%)',
                }}
              />

              <div
                className="flex items-center justify-between gap-4 border-b pb-5"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  {!avatarError ? (
                    <img
                      src={githubStats?.avatarUrl || PROFILE.avatarUrl}
                      alt="Ahmed Mohamed"
                      width={56}
                      height={56}
                      fetchPriority="high"
                      className="h-14 w-14 shrink-0 rounded-xl border object-cover"
                      style={{ borderColor: 'var(--border-strong)' }}
                      onError={() => setAvatarError(true)}
                    />
                  ) : (
                    <div
                      translate="no"
                      className="font-display flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border text-lg font-extrabold"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-strong)',
                        color: 'var(--accent)',
                      }}
                    >
                      {PROFILE.monogram}
                    </div>
                  )}

                  <div className="min-w-0">
                    <h2
                      translate="no"
                      className="font-display truncate text-lg font-bold leading-tight"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {PROFILE.fullName}
                    </h2>
                    <p
                      className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{PROFILE.neighborhood}</span>
                    </p>
                  </div>
                </div>

                <span
                  translate="no"
                  className="font-mono-tech hidden shrink-0 rounded-lg border px-2.5 py-1 text-[11px] font-medium sm:inline-block"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--accent)',
                  }}
                >
                  @ahmed62001
                </span>
              </div>

              {/* 2x2 Bento Metrics */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                {statItems.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border p-3.5"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <p
                      className="font-display tabular-nums text-2xl font-extrabold tracking-tight"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {stat.value}
                    </p>
                    <p
                      className="mt-0.5 text-xs font-medium"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Availability & Focus Strip */}
              <div
                className="mt-4 rounded-xl border p-4"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div className="flex items-start gap-2.5">
                  <Terminal
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <div className="text-xs leading-relaxed">
                    <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {PROFILE.availability}
                    </p>
                    <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>
                      Target roles: Customer Service, Data Entry, IT / Technical Support &amp; Junior Software Engineering.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
