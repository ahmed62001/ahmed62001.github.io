import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const DISCIPLINES = ['SOFTWARE', 'DATA', 'OPERATIONS'];
const INTRO_DURATION_MS = 2400;
const INTRO_HOLD_MS = 100;

export default function OpeningIntro({ visible, onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let frameId = 0;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / INTRO_DURATION_MS, 1);
      // Ease-out cubic progression for tactile studio counter feel
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);

    const exitTimer = window.setTimeout(() => {
      onComplete();
    }, INTRO_DURATION_MS + INTRO_HOLD_MS);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onComplete();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(exitTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="opening-intro"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio opening introduction"
          initial={{ y: '0%' }}
          animate={{ y: '0%' }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden px-5 py-6 sm:px-10 sm:py-9"
          style={{
            backgroundColor: '#080A0D',
            color: '#F4F6FA',
          }}
        >
          {/* Architectural grid + ambient emerald radial aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(60% 50% at 50% 48%, rgba(16, 185, 129, 0.14) 0%, rgba(8, 10, 13, 0) 70%)',
            }}
          />

          {/* Top Registration Bar */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative z-10 flex items-center justify-between gap-4"
          >
            <div className="font-mono-tech flex items-center gap-2.5 text-[11px] tracking-widest uppercase text-[#98A3B6]">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: '#10B981' }}
                aria-hidden="true"
              />
              <span>CAIRO, EG · 30.0444° N</span>
            </div>

            <button
              type="button"
              onClick={onComplete}
              className="font-mono-tech inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-medium tracking-wider uppercase text-[#F4F6FA] transition-colors hover:border-[#10B981] hover:text-[#34D399]"
            >
              <span>Skip Intro</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </button>
          </motion.div>

          {/* Center Kinetic Monogram & Wordmark */}
          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-[#0F131A]/90 shadow-2xl sm:h-24 sm:w-24"
            >
              {/* Precision corner brackets */}
              <span
                aria-hidden="true"
                className="absolute -top-1 -left-1 h-3 w-3 border-t-2 border-l-2 border-[#10B981]"
              />
              <span
                aria-hidden="true"
                className="absolute -right-1 -bottom-1 h-3 w-3 border-r-2 border-b-2 border-[#F59E0B]"
              />
              <span
                translate="no"
                className="font-display text-2xl font-extrabold tracking-tight text-[#F4F6FA] sm:text-3xl"
              >
                {PROFILE.monogram}
              </span>
            </motion.div>

            <div className="mt-7 overflow-hidden">
              <motion.h1
                translate="no"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-3xl font-extrabold tracking-tight text-[#F4F6FA] sm:text-5xl md:text-6xl"
              >
                {PROFILE.name}
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.32, ease: 'easeOut' }}
              className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
            >
              {DISCIPLINES.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2.5 sm:gap-3">
                  <span className="font-mono-tech text-xs font-medium tracking-[0.2em] text-[#98A3B6] sm:text-sm">
                    {item}
                  </span>
                  {idx < DISCIPLINES.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-[#10B981]"
                    />
                  )}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Bottom Precision Progress Hairline */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' }}
            className="relative z-10 mx-auto w-full max-w-2xl"
          >
            <div className="mb-2.5 flex items-center justify-between text-[11px] font-medium tracking-widest uppercase text-[#98A3B6]">
              <span className="font-mono-tech">PORTFOLIO · 2026</span>
              <span className="font-mono-tech tabular-nums text-[#10B981]">
                {String(progress).padStart(2, '0')}%
              </span>
            </div>

            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full w-full origin-left rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #10B981 0%, #34D399 70%, #F59E0B 100%)',
                  transform: `scaleX(${progress / 100})`,
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
