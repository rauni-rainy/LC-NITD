import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const MARQUEE = Array(10).fill('MEMBERSHIP DRIVE • JOIN THE CIRCLE • AUDITIONS • WEB DEV • DESIGN • SPEAK • WRITE • EDIT • ').join('');

const ROLES = [
  { title: 'Web Development', desc: 'React, TypeScript, Tailwind, Full-Stack, UI/UX Magic', color: '#c9a840' },
  { title: 'Graphic Designing', desc: 'Photoshop, Illustrator, Figma, Visual Identity System', color: '#e08585' },
  { title: 'Content Writing', desc: 'Copywriting, Storytelling, Editorial Framing', color: '#fcc201' },
  { title: 'Public Speaking', desc: 'MUNs, Debates, Anchoring, Crowd Control', color: '#60a5fa' },
  { title: 'Video Editing', desc: 'Premiere Pro, After Effects, Motion Graphics', color: '#c084fc' },
];

// Typewriter for tagline
function TypewriterTag({ isActive }: { isActive: boolean }) {
  const TEXT = "If you create, express, and think differently — we're looking for you.";
  const [chars, setChars] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isActive) { setChars(0); setDone(false); return; }
    if (done) return;
    if (chars < TEXT.length) {
      const t = setTimeout(() => setChars(c => c + 1), 40);
      return () => clearTimeout(t);
    } else {
      setDone(true);
    }
  }, [isActive, chars, done]);

  return (
    <span className="font-antonio text-zinc-300 text-base md:text-xl">
      {TEXT.slice(0, chars)}
      {!done && (
        <motion.span
          className="inline-block w-[2px] h-[1em] bg-[#fcc201] ml-0.5 align-middle"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.7, repeat: Infinity }}
        />
      )}
    </span>
  );
}

export function AuditionsFloor({ isActive }: { isActive: boolean }) {
  return (
    <div className="w-full h-full relative overflow-hidden flex flex-col bg-[#1a1614] pt-[120px] lg:pt-[160px] pb-16 lg:pb-32">

      {/* ── BACKGROUND MARQUEES ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.06] z-0 flex flex-col justify-around py-16">
        <div className="whitespace-nowrap text-[#fcc201] text-6xl md:text-8xl font-staatliches uppercase animate-marquee">{MARQUEE}</div>
        <div className="whitespace-nowrap text-[#974B60] text-5xl md:text-7xl font-staatliches uppercase animate-marquee-slow" style={{ animationDirection: 'reverse' }}>{MARQUEE}</div>
        <div className="whitespace-nowrap text-[#e08585] text-6xl md:text-8xl font-staatliches uppercase animate-marquee-slower">{MARQUEE}</div>
      </div>

      {/* GRAIN REMOVED FOR PERFORMANCE */}

      <div className="relative z-10 flex-1 flex flex-col px-5 md:px-10 overflow-hidden gap-5 max-w-[1800px] w-full mx-auto justify-start">

        {/* Top row: tag + typewriter + CTA */}
        <div className="shrink-0 flex flex-col xl:flex-row xl:items-end justify-start gap-x-16 gap-y-6 relative">
          <div className="shrink-0">
            <motion.div
              className="flex items-center gap-3 mb-3"
              initial={{ opacity: 0, x: -20 }}
              animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="w-[18px] h-[18px] bg-[#fcc201] border-[2px] border-black" />
              <span className="font-antonio text-[#fcc201] text-xs tracking-[0.4em] uppercase">Annual Membership Drive</span>
            </motion.div>

            <div className="overflow-hidden mb-3">
              <motion.h2
                className="font-staatliches text-white uppercase leading-[0.85] tracking-tight"
                style={{ fontSize: 'clamp(4rem, 13vw, 11rem)' }}
                initial={{ y: '110%' }}
                animate={isActive ? { y: 0 } : { y: '110%' }}
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
              >
                Join the Circle
              </motion.h2>
            </div>

            <TypewriterTag isActive={isActive} />
          </div>

          {/* CTA Button moved next to title */}
          <motion.div
            className="xl:mb-8 shrink-0"
            initial={{ opacity: 0, x: 20 }}
            animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <Link to="/auditions">
              <div className="font-staatliches text-lg md:text-2xl tracking-widest uppercase px-6 md:px-8 py-3 md:py-4 bg-[#fcc201] text-black border-[4px] border-black shadow-[4px_6px_0_#000] md:shadow-[6px_8px_0_#000] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[6px_8px_0_#000] md:hover:shadow-[8px_10px_0_#000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-150 whitespace-nowrap">
                Apply Now →
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Mobile Domains List - Compact & Colorful Tags */}
        <div className="flex md:hidden flex-wrap gap-2 md:gap-3 mt-4 w-full">
          {ROLES.map((r, i) => (
            <motion.div
              key={`mob-${r.title}`}
              className="px-3 py-1.5 border-[2px] border-black shadow-[2px_3px_0_#000] flex items-center justify-center relative active:translate-y-1 active:translate-x-1 active:shadow-none transition-all duration-150"
              style={{ backgroundColor: r.color }}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={isActive ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 10 }}
              transition={{ delay: 0.6 + i * 0.1, duration: 0.4 }}
            >
               <span className="font-staatliches text-black text-base md:text-xl tracking-widest uppercase leading-none mt-1">{r.title}</span>
            </motion.div>
          ))}
        </div>

        {/* Roles Flex Grid Desktop - Retro Brutalist */}
        <div className="hidden md:flex flex-wrap gap-4 flex-1 items-start mt-2">
          {ROLES.map((r, i) => (
            <motion.div
              key={r.title}
              className="w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)] xl:w-[calc(20%-13px)] bg-[#232020] border-[3px] border-black shadow-[4px_6px_0_#000] rounded-xl p-6 flex flex-col justify-between hover:-translate-y-1 hover:-translate-x-1 transition-all duration-200 group overflow-hidden relative min-h-[180px]"
              style={{ '--hover-shadow': `6px_8px_0_${r.color}` } as any}
              initial={{ opacity: 0, y: 24 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ delay: 0.35 + i * 0.1, duration: 0.5 }}
              whileHover={{ boxShadow: `6px 8px 0 ${r.color}` }}
            >
              {/* Color accent top bar */}
              <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: r.color }} />
              <div className="font-staatliches text-white text-3xl lg:text-4xl tracking-wide mt-2 block break-words" style={{ lineHeight: '0.9' }}>{r.title}</div>
              <div className="font-antonio text-zinc-400 text-sm leading-relaxed mt-4">{r.desc}</div>
              <div className="mt-8 w-6 h-[2px] transition-all duration-300 group-hover:w-full" style={{ background: r.color }} />
            </motion.div>
          ))}
        </div>

        {/* Bottom wrapper removed because tagline is now in typewriter */}
      </div>
    </div>
  );
}
