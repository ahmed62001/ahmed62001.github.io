import { BarChart3, Code2, Cpu, Headset } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

const ICON_MAP = {
  Code2,
  BarChart3,
  Cpu,
  Headset,
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b py-16 sm:py-24"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p
            className="font-mono-tech text-xs font-semibold tracking-widest uppercase"
            style={{ color: 'var(--accent)' }}
          >
            02 · Capabilities Matrix
          </p>
          <h2
            className="font-display mt-2.5 text-3xl font-extrabold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Skills &amp; Technical Stack
          </h2>
          <p
            className="mt-2.5 max-w-2xl text-sm sm:text-base"
            style={{ color: 'var(--text-secondary)' }}
          >
            Grouped directly from production software repositories, Udacity/FWD engineering
            training, and daily client-facing &amp; IT operations work.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = ICON_MAP[group.iconName] || Code2;
            return (
              <div
                key={group.id}
                className="studio-card rounded-2xl p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-start gap-3.5">
                    <div
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--accent)',
                      }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3
                        className="font-display text-lg font-bold tracking-tight"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {group.title}
                      </h3>
                      <p
                        className="mt-0.5 text-xs sm:text-sm"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  <span
                    className="font-mono-tech tabular-nums shrink-0 text-xs font-semibold"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label={group.title}>
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-xl border px-3 py-1.5 text-xs font-medium sm:text-sm"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
