import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const MARQUEE = Array(10).fill('DÉJÀ VU • ANNUAL MAGAZINE • 2004–2018 • DARKEST WHITE • NIT DURGAPUR • MEMORIES IN INK • ').join('');

// Sprocket hole row
const Sprockets = ({ count = 14 }: { count?: number }) => (
  <div className="flex justify-around w-full">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="w-4 h-6 md:w-5 md:h-8 border-[2px] border-[#c9a840]/25 rounded-sm" />
    ))}
  </div>
);

export function DejaVuFloor({ isActive }: { isActive: boolean }) {
  return (
    <div className="w-full h-full relative overflow-hidden flex flex-col" style={{ background: '#120e09' }}>

      {/* ── MARQUEE BACKGROUND ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.07] z-0 flex flex-col justify-around py-20">
        <div className="whitespace-nowrap text-[#c9a840] text-6xl md:text-8xl font-staatliches uppercase animate-marquee">{MARQUEE}</div>
        <div className="whitespace-nowrap text-[#bb943a] text-5xl md:text-7xl font-staatliches uppercase animate-marquee-slow" style={{ animationDirection: 'reverse' }}>{MARQUEE}</div>
        <div className="whitespace-nowrap text-[#c9a840] text-6xl md:text-8xl font-staatliches uppercase animate-marquee-slower">{MARQUEE}</div>
      </div>

      {/* GRAIN REMOVED FOR PERFORMANCE */}

      {/* ── TOP SPROCKETS ── */}
      <motion.div
        className="px-2 py-2 z-20 relative"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <Sprockets />
      </motion.div>

      {/* ── MAIN CONTENT ── */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center py-4">

        {/* Frame counter - Desktop Only */}
        <motion.div
           className="hidden md:flex items-center gap-4 mb-6"
           initial={{ opacity: 0, y: -16 }}
           animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
           transition={{ delay: 0.35, duration: 0.5 }}
        >
          <div className="h-px w-10 bg-[#c9a840]/30" />
          <span className="font-antonio text-[#c9a840]/60 text-xs tracking-[0.5em] uppercase text-center whitespace-nowrap">
            Annual Magazine · 2004–2018
          </span>
          <div className="h-px w-10 bg-[#c9a840]/30" />
        </motion.div>

        {/* Title */}
        <div className="overflow-hidden mb-4">
          <motion.h2
            className="font-staatliches uppercase tracking-tight leading-[0.85]"
            style={{ fontSize: 'clamp(5rem, 16vw, 14rem)', color: '#c9a840' }}
            initial={{ y: '105%' }}
            animate={isActive ? { y: 0 } : { y: '105%' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            Déjà Vu
          </motion.h2>
        </div>

        {/* Subtitle / years */}
        <motion.div
          className="font-antonio text-[#c9a840]/40 text-sm tracking-[0.5em] uppercase mb-6"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <span className="md:hidden">ANNUAL MAGAZINE</span>
          <span className="hidden md:inline">2004 ───────────── 2018</span>
        </motion.div>

        {/* Description card */}
        <motion.div
          className="bg-[#1a1512]/80 border-[4px] border-black shadow-[6px_8px_0_#c9a840] rounded-xl p-6 max-w-2xl hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[8px_10px_0_#c9a840] transition-all duration-300 mb-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <p className="font-antonio text-zinc-400 text-base md:text-lg leading-relaxed">
            Fourteen years of campus life distilled into ink and paper. The annual magazine of the Literary Circle that captured every story, every face, every memory — from 2004 to 2018. Succeeded in digital form by <span className="text-[#c9a840] font-bold">Darkest White</span>.
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          className="flex flex-wrap gap-4 justify-center"
          initial={{ opacity: 0, y: 16 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ delay: 0.9, duration: 0.5 }}
        >
          <Link to="/dejavu">
            <div className="font-staatliches text-xl tracking-widest uppercase px-8 py-3 bg-[#c9a840] text-black border-[4px] border-black shadow-[5px_6px_0_#000] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[7px_8px_0_#000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-150">
              Open Archive
            </div>
          </Link>
          <a href="https://darkestwhiteblog.wordpress.com/" target="_blank" rel="noopener noreferrer">
            <div className="font-staatliches text-xl tracking-widest uppercase px-8 py-3 text-[#c9a840] border-[4px] border-[#c9a840]/30 hover:border-[#c9a840] shadow-[5px_6px_0_rgba(201,168,64,0.15)] hover:shadow-[5px_6px_0_#c9a840] transition-all duration-150">
              Darkest White ↗
            </div>
          </a>
        </motion.div>
      </div>

      {/* ── BOTTOM SPROCKETS ── */}
      <motion.div
        className="px-2 py-2 z-20 relative"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <Sprockets />
      </motion.div>
    </div>
  );
}
