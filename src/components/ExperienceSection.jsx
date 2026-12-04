import { Award, Briefcase, GraduationCap, Languages } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
  PROFILE,
} from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b py-16 sm:py-24"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Editorial Narrative */}
          <div className="lg:col-span-5">
            <p
              className="font-mono-tech text-xs font-semibold tracking-widest uppercase"
              style={{ color: 'var(--accent)' }}
            >
              03 · Background &amp; Credentials
            </p>
            <h2
              className="font-display mt-2.5 text-3xl font-extrabold tracking-tight sm:text-4xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Experience, Education &amp; Certifications
            </h2>
            <p
              className="mt-4 text-sm leading-relaxed sm:text-base"
              style={{ color: 'var(--text-secondary)' }}
            >
              Since July 2022, I have worked on the operational front line—managing daily invoicing,
              client and supplier relationships, branch workstation setup, and staff software
              training—while building modern web, mobile, and Python analytics software.
            </p>

            <ul className="mt-6 space-y-3">
              {PROFILE.summaryPoints.map((point) => (
                <li
                  key={point}
                  className="studio-card rounded-xl p-4 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Chronological Timeline & Credentials */}
          <div className="space-y-6 lg:col-span-7">
            {/* Work Experience */}
            {EXPERIENCE.map((item) => (
              <div
                key={item.role}
                className="studio-card relative overflow-hidden rounded-2xl p-6"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-[3px]"
                  style={{ backgroundColor: 'var(--accent)' }}
                />

                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <span
                      className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--accent)',
                      }}
                    >
                      <Briefcase className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3
                        className="font-display text-lg font-bold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {item.role}
                      </h3>
                      <p
                        className="text-sm font-medium"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {item.organization} · {item.location}
                      </p>
                    </div>
                  </div>
                  <span
                    className="font-mono-tech tabular-nums shrink-0 rounded-lg border px-2.5 py-1 text-xs font-medium"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--accent)',
                    }}
                  >
                    {item.period}
                  </span>
                </div>

                <ul
                  className="mt-4 space-y-2.5 border-t pt-4"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: 'var(--accent)' }}
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Education */}
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="studio-card rounded-2xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <span
                      className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                      style={{
                        backgroundColor: 'var(--warm-soft)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--warm)',
                      }}
                    >
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3
                        className="font-display text-lg font-bold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {edu.degree}
                      </h3>
                      <p
                        className="text-sm font-medium"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                  <span
                    className="font-mono-tech tabular-nums shrink-0 rounded-lg border px-2.5 py-1 text-xs"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {edu.period}
                  </span>
                </div>
              </div>
            ))}

            {/* Certifications */}
            <div className="grid gap-4 sm:grid-cols-2">
              {CERTIFICATIONS.map((group) => (
                <div key={group.provider} className="studio-card rounded-2xl p-5">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4" style={{ color: 'var(--warm)' }} aria-hidden="true" />
                    <h3
                      className="font-display text-base font-bold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {group.provider}
                    </h3>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {group.items.map((cert) => (
                      <li
                        key={cert}
                        className="text-xs leading-relaxed sm:text-sm"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        • {cert}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Languages */}
            <div className="studio-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
              <div className="flex items-center gap-2.5">
                <Languages className="h-4 w-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                <span
                  className="font-display text-sm font-bold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Languages
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map((lang) => (
                  <span
                    key={lang.name}
                    className="font-mono-tech rounded-lg border px-3 py-1 text-xs"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {lang.name}: {lang.level}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
