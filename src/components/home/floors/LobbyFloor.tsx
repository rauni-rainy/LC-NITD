import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';

interface FloorProps { isActive: boolean; }

const MARQUEE_ROW = Array(12).fill('THE LITERARY CIRCLE • EST. 1994 • TRANSCEND THE ORDINARY • ').join('');

// Vertical scrolling columns — relatable club content
const COL1 = ['VERVE', 'NITMUN', 'HUMANS OF NITD', 'YEARBOOK', 'TEDX', 'DARKEST WHITE', 'VERVE', 'NITMUN', 'HUMANS OF NITD', 'YEARBOOK', 'TEDX', 'DARKEST WHITE'];
const COL2 = ['debates', 'open mics', 'poetry', 'articles', 'stories', 'memories', 'debates', 'open mics', 'poetry', 'articles', 'stories', 'memories'];
const COL3 = ['CREATIVE', 'LITERARY', 'EXPRESSION', 'IDEAS', 'CONFLUENCE', 'CREATIVE', 'LITERARY', 'EXPRESSION', 'IDEAS', 'CONFLUENCE'];
const COL4 = ['Since 1994', 'The Club', 'The Circle', 'Since 1994', 'The Club', 'The Circle', 'Since 1994', 'The Club'];

function VerticalMarquee({ words, duration, direction = 1, color = '#ffffff', size = 'text-sm', className = '' }: {
  words: string[]; duration: number; direction?: 1 | -1; color?: string; size?: string; className?: string;
}) {
  const items = [...words, ...words]; // duplicate for seamless loop
  return (
    <div className="overflow-hidden h-full flex flex-col">
      <motion.div
        className={`flex flex-col gap-3 ${className}`}
        animate={{ y: direction === 1 ? [0, '-50%'] : ['-50%', 0] }}
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
        style={{ willChange: 'transform' }}
      >
        {items.map((w, i) => (
          <div
            key={i}
            className={`font-staatliches uppercase tracking-wide whitespace-nowrap ${size} select-none`}
            style={{ color, opacity: 0.06 + (i % 3) * 0.04 }}
          >
            {w}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function LobbyFloor({ isActive }: FloorProps) {
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);

  return (
    <div className="w-full h-full relative overflow-hidden flex flex-col md:flex-row pt-12 md:pt-20" style={{ background: '#1a1614' }}>

      {/* ── HORIZONTAL MARQUEE BG (subtle) ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.04] z-0 flex flex-col justify-around py-16">
        <div className="whitespace-nowrap text-[#fcc201] text-6xl md:text-8xl font-staatliches uppercase animate-marquee">{MARQUEE_ROW}</div>
        <div className="whitespace-nowrap text-[#e08585] text-5xl md:text-7xl font-staatliches uppercase animate-marquee-slow" style={{ animationDirection: 'reverse' }}>{MARQUEE_ROW}</div>
        <div className="whitespace-nowrap text-[#974B60] text-6xl font-staatliches uppercase animate-marquee-slower">{MARQUEE_ROW}</div>
      </div>

      {/* GRAIN REMOVED FOR PERFORMANCE */}

      {/* ── LEFT COLUMN ── */}
      <div className="relative z-10 flex flex-col justify-start md:justify-between px-6 md:px-10 pt-16 md:pt-4 pb-2 md:pb-32 w-full md:w-[50%] shrink-0 gap-4 md:gap-0">

        {/* Top tag removed */}

        {/* Giant title */}
        <div className="md:flex-1 flex flex-col justify-start md:justify-center pb-2 md:pb-8">
          <div className="overflow-hidden">
            <motion.div
              className="font-staatliches text-white uppercase leading-[0.82]"
              style={{ fontSize: 'clamp(3.5rem, 11vw, 10.5rem)' }}
              initial={{ y: '110%' }}
              animate={isActive ? { y: 0 } : { y: '110%' }}
              transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1], delay: 0.06 }}
            >
              The Literary
            </motion.div>
          </div>
          <div className="overflow-hidden mb-5 md:mb-8">
            <motion.div
              className="font-staatliches uppercase leading-[0.82]"
              style={{ fontSize: 'clamp(3.5rem, 11vw, 10.5rem)', color: '#fcc201' }}
              initial={{ y: '110%' }}
              animate={isActive ? { y: 0 } : { y: '110%' }}
              transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1], delay: 0.18 }}
            >
              Circle
            </motion.div>
          </div>

          <motion.div
            className="flex items-center gap-3 md:gap-4 mb-5 md:mb-8"
            initial={{ opacity: 0, y: 10 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
             <span className="font-staatliches text-lg md:text-3xl tracking-widest text-[#fcc201] uppercase border-[2px] border-[#fcc201] px-3 md:px-4 py-1">EST. 1994</span>
             <div className="h-px bg-[#fcc201]/30 flex-1 max-w-[120px]" />
          </motion.div>


          {/* CTAs (Desktop) & Paragraph (Mobile) */}
          <motion.div
            className="flex flex-col md:flex-row md:flex-wrap gap-2 md:gap-3 w-full md:w-auto justify-start"
            initial={{ opacity: 0, y: 10 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="hidden md:flex flex-1 md:flex-none min-w-0">
              <Link to="/verve" className="w-full">
                <div className="w-full h-full flex items-center justify-center text-center font-staatliches text-[13px] sm:text-base md:text-xl tracking-widest uppercase px-1 md:px-7 py-2.5 md:py-3 bg-[#fcc201] text-black border-[3px] md:border-[4px] border-black shadow-[3px_4px_0_#000] md:shadow-[5px_6px_0_#000] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[5px_6px_0_#000] md:hover:shadow-[7px_8px_0_#000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-150 whitespace-nowrap">
                  Explore Verve
                </div>
              </Link>
            </div>
            
            <div className="hidden md:flex flex-1 md:flex-none min-w-0">
              <Link to="/nitmunxiv" className="w-full">
                <div className="w-full h-full flex items-center justify-center text-center font-staatliches text-[13px] sm:text-base md:text-xl tracking-widest uppercase px-1 md:px-7 py-2.5 md:py-3 border-[3px] md:border-[4px] border-white/20 text-white hover:border-[#e08585] hover:text-[#e08585] transition-all duration-150 whitespace-nowrap">
                  NITMUN XIV
                </div>
              </Link>
            </div>

            {/* Mobile Paragraph */}
            <div className="md:hidden mt-0 pr-2">
              <p className="font-antonio text-zinc-300 text-[14px] sm:text-[15px] leading-relaxed text-justify" style={{ textJustify: 'inter-word' }}>
                Literary Circle is NIT Durgapur's oldest student body, established back in 1994—a time before the concept of clubs even existed here. Today, it remains a premier space for creative expression beyond technical academia. We host Verve - Eastern India's largest literary-cum-youth festival, now in its 20th edition, alongside initiatives like our blogs, The Darkest White, Humans of NIT Durgapur, the annual yearbook, and TEDxNITDurgapur. 
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── RIGHT COLUMN — Vertical scrolling word columns + manifesto ── */}
      <motion.div
        className="relative z-10 flex-1 flex flex-col overflow-hidden"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        {/* Vertical word columns */}
        <div className="flex-1 flex gap-4 px-4 py-6 overflow-hidden relative">

          {/* Fade edges top & bottom */}
          <div className="absolute inset-x-0 top-0 h-24 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to bottom, #1a1614, transparent)' }} />
          <div className="absolute inset-x-0 bottom-0 h-24 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to top, #1a1614, transparent)' }} />

          {/* Col 1 — big gold Staatliches, slow down */}
          <div className="flex-1">
            <VerticalMarquee words={COL1} duration={18} direction={1} color="#fcc201" size="text-2xl md:text-5xl" />
          </div>

          {/* Col 2 — small Antonio, medium speed, opposite */}
          <div className="flex-1">
            <VerticalMarquee words={COL2} duration={14} direction={-1} color="#e08585" size="text-base md:text-xl" />
          </div>

          {/* Col 3 — medium Staat., fast */}
          <div className="flex-1">
            <VerticalMarquee words={COL3} duration={22} direction={1} color="#974B60" size="text-xl md:text-3xl" />
          </div>

          {/* Col 4 — tiny Antonio, slowest, opposite */}
          <div className="hidden md:block flex-1">
            <VerticalMarquee words={COL4} duration={11} direction={-1} color="#c9a840" size="text-sm md:text-lg" />
          </div>

          {/* ── Centered manifesto card on top of columns ── */}
          <div className="absolute inset-0 flex items-center justify-center z-20 px-4 md:px-8 pb-12 md:pb-0">
            <motion.div
              className="bg-[#1a1614]/95 backdrop-blur-md border-[3px] md:border-[4px] border-black shadow-[6px_8px_0_#000] md:shadow-[8px_10px_0_#000] p-5 md:p-10 w-full max-w-lg hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[8px_10px_0_#fcc201] md:hover:shadow-[10px_12px_0_#fcc201] transition-all duration-300 relative group"
              initial={{ opacity: 0, scale: 0.88, y: 16 }}
              animate={isActive ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.88, y: 16 }}
              transition={{ duration: 0.7, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="absolute -top-3 -right-3 w-5 h-5 md:w-6 md:h-6 bg-[#fcc201] border-[2px] border-black rotate-12 group-hover:rotate-45 transition-transform" />

              <div className="font-antonio text-[#fcc201] text-[10px] md:text-sm tracking-[0.3em] uppercase mb-3 opacity-90 border-b border-[#fcc201]/30 pb-1 md:pb-2 inline-block">Our Identity</div>

              {/* Desktop view: original paragraph */}
              <p className="hidden md:block font-antonio text-zinc-300 text-[17px] leading-relaxed mb-6 text-justify" style={{ textJustify: 'inter-word' }}>
                Literary Circle is NIT Durgapur's oldest student body, established back in 1994—a time before the concept of clubs even existed here. Today, it remains a premier space for creative expression beyond technical academia. We host Verve - Eastern India's largest literary-cum-youth festival, now in its 20th edition, alongside initiatives like our blogs, The Darkest White, Humans of NIT Durgapur, the annual yearbook, and TEDxNITDurgapur. 
              </p>
              
              <div className="bg-[#232020] p-3 md:p-4 border-l-[4px] border-[#e08585]">
                 <p className="font-staatliches text-[#e08585] text-lg sm:text-xl md:text-2xl leading-none tracking-wide">
                   A confluence of ideas, stories, and creativity, we give every student a chance to transcend the ordinary.
                 </p>
              </div>

            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* ── ABOUT LITERARY CIRCLE MODAL ── */}
      <AnimatePresence>
        {isAboutModalOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsAboutModalOpen(false)}
          >
            <motion.div
              className="bg-[#1a1614] border-[4px] border-[#fcc201] shadow-[10px_12px_0_#000] p-8 md:p-12 w-full max-w-2xl relative"
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsAboutModalOpen(false)}
                className="absolute top-4 right-4 text-[#fcc201] hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              <h2 className="font-staatliches text-3xl md:text-5xl text-[#fcc201] mb-6 uppercase tracking-wider">About Literary Circle</h2>
              
              <p className="font-antonio text-zinc-300 text-lg md:text-xl leading-relaxed text-justify mb-6">
                Literary Circle is NIT Durgapur's oldest student body, established back in 1994—a time before the concept of clubs even existed here. Today, it remains a premier space for creative expression beyond technical academia. We host Verve - Eastern India's largest literary-cum-youth festival, now in its 20th edition, alongside initiatives like our blogs, The Darkest White, Humans of NIT Durgapur, the annual yearbook, and TEDxNITDurgapur.
              </p>

              <div className="bg-[#232020] p-5 border-l-[4px] border-[#e08585]">
                 <p className="font-staatliches text-[#e08585] text-xl md:text-2xl leading-none tracking-wide">
                   A confluence of ideas, stories, and creativity, we give every student a chance to transcend the ordinary.
                 </p>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
