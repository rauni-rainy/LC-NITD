import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import nitmunLogo from '../../../assets/home-page/nitmun-logog.jpeg';

const MARQUEE = Array(12).fill('MODEL UNITED NATIONS • GLOBAL DIPLOMACY • THE FORUM • ').join('');

export function NitmunFloor({ isActive }: { isActive: boolean }) {
  return (
    <div className="w-full h-full flex flex-col pt-20 relative overflow-hidden" style={{ background: '#0a0d14' }}>
      
      {/* ── BACKGROUND GRID & RADAR EFFECTS ── */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06] z-[1]" style={{
        backgroundImage: `linear-gradient(#fcc201 1px, transparent 1px), linear-gradient(90deg, #fcc201 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
        backgroundPosition: 'center center',
      }} />

      {/* Sweeping Radar gradient */}
      <motion.div 
        className="absolute inset-[10%] rounded-full border border-[#fcc201]/10 pointer-events-none z-[2]"
        animate={isActive ? { rotate: 360 } : {}}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
      >
        <div className="w-1/2 h-full bg-gradient-to-r from-transparent to-[#fcc201]/5" style={{ clipPath: 'polygon(100% 50%, 0 0, 0 100%)' }} />
      </motion.div>

      {/* GRAIN REMOVED FOR PERFORMANCE */}


      {/* ── MASSIVE LOGO BLEED ── */}
      <motion.div
        className="absolute top-[-15%] right-[-20%] w-[80vw] max-w-[900px] h-[80vw] max-h-[900px] rounded-full overflow-hidden border-[8px] border-[#fcc201]/20 opacity-30 mix-blend-screen z-[4]"
        initial={{ rotate: -45, scale: 0.8 }}
        animate={isActive ? { rotate: 0, scale: 1 } : { rotate: -45, scale: 0.8 }}
        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
      >
        <img src={nitmunLogo} alt="" className="w-full h-full object-cover grayscale brightness-200 contrast-200" />
        <div className="absolute inset-0 bg-[#fcc201] mix-blend-multiply" />
      </motion.div>


      {/* ── SCROLLING CLASSIFICATION TAPES ── */}
      <div className="absolute bottom-6 left-[-10%] w-[120%] h-8 bg-black/60 backdrop-blur-sm border-y border-[#fcc201]/30 flex items-center z-[5] rotate-[2deg]">
        <div className="font-antonio text-[#fcc201] text-[10px] tracking-[0.5em] uppercase whitespace-nowrap animate-marquee">
          {Array(20).fill('/// UNITED NATIONS SECURITY COUNCIL /// UNITED NATIONS HUMAN RIGHTS COUNCIL /// UNITED NATIONS GENERAL ASSEMBLY /// ALL INDIA POLITICAL PARTIES MEET ').join('')}
        </div>
      </div>
      
      <div className="absolute bottom-16 left-[-10%] w-[120%] h-8 bg-[#fcc201] flex items-center z-[4] rotate-[-1deg] opacity-90">
        <div className="font-staatliches text-black text-2xl tracking-widest uppercase whitespace-nowrap animate-marquee-slower" style={{ animationDirection: 'reverse' }}>
          {MARQUEE}
        </div>
      </div>


      {/* ── MAIN CONTENT ── */}
      <div className="flex-1 relative z-10 flex flex-col justify-center px-6 md:px-16 lg:px-24 pb-24 pt-12 md:pt-0">
        
        <div className="max-w-4xl relative">
          
          {/* Top Identifier */}
          <motion.div
            className="flex items-center gap-4 mb-6"
            initial={{ opacity: 0, x: -30 }}
            animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="w-12 h-[2px] bg-[#fcc201]" />
            <span className="font-antonio text-[#fcc201]/80 text-xs md:text-sm tracking-[0.5em] uppercase font-bold">Diplomatic Forum</span>
            {/* Blinking recording dot */}
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse ml-2" />
          </motion.div>
          
          {/* ── KINETIC 3D TYPOGRAPHY + BUTTON ── */}
          <div className="relative mb-8 flex flex-col xl:flex-row xl:items-end gap-10 xl:gap-20" style={{ perspective: '1200px' }}>
            
            <div className="relative cursor-default">
              {/* NIT */}
              <motion.div
                className="font-staatliches uppercase leading-[0.75] text-transparent"
                style={{
                  fontSize: 'clamp(7rem, 25vw, 15rem)',
                  WebkitTextStroke: '2px rgba(255, 255, 255, 0.1)',
                  color: 'white',
                }}
                initial={{ opacity: 0, y: 50, rotateX: 60 }}
                animate={isActive ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 50, rotateX: 60 }}
                transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                NIT
              </motion.div>

              {/* MUN */}
              <motion.div
                className="font-staatliches uppercase leading-[0.75] drop-shadow-[0_15px_30px_rgba(252,194,1,0.2)] md:ml-24 mt-[-1rem] md:mt-[-3rem] relative z-20"
                style={{
                  fontSize: 'clamp(7rem, 25vw, 15rem)',
                  background: 'linear-gradient(to bottom, #fff, #fcc201)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
                initial={{ opacity: 0, x: -50 }}
                animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.span 
                  className="absolute inset-0 text-transparent pointer-events-none"
                  style={{ WebkitTextStroke: '2px #fcc201', x: '8px', y: '12px', zIndex: -1 }}
                  initial={{ opacity: 0 }}
                  animate={isActive ? { opacity: 0.6 } : { opacity: 0 }}
                  transition={{ delay: 0.8, duration: 0.4 }}
                >
                  MUN
                </motion.span>
                MUN
              </motion.div>
            </div>

            {/* Brutalist Join Button */}
            <motion.div
              className="xl:pb-8 flex"
              initial={{ opacity: 0, y: 20 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <Link to="/nitmunxiv">
                <div className="group relative whitespace-nowrap inline-flex flex-col justify-center items-center overflow-hidden border-[3px] md:border-[4px] border-[#fcc201] bg-black text-[#fcc201] px-6 py-3 md:px-10 md:py-5 shadow-[4px_4px_0_#fcc201] md:shadow-[8px_8px_0_#fcc201] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[8px_8px_0_#fcc201] md:hover:shadow-[12px_12px_0_#fcc201] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-200">
                  <div className="absolute inset-0 bg-[#fcc201] scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-300 ease-[0.16,1,0.3,1] z-0" />
                  <span className="font-staatliches text-xl md:text-2xl tracking-widest uppercase relative z-10 group-hover:text-black transition-colors duration-300 flex items-center gap-2">
                    Join Assembly
                    <svg className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2.5" d="M5 12h14m-7-7l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            </motion.div>
            
          </div>

          {/* Description Box */}
          <motion.div
            className="font-antonio text-zinc-300 text-sm md:text-lg leading-relaxed max-w-xl mb-12 pl-6 border-l-[4px] border-[#fcc201] relative"
            initial={{ opacity: 0, scaleY: 0, transformOrigin: 'top' }}
            animate={isActive ? { opacity: 1, scaleY: 1 } : { opacity: 0, scaleY: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <div className="absolute top-0 -left-[14px] w-6 h-[2px] bg-[#fcc201]" />
            <div className="absolute bottom-0 -left-[14px] w-6 h-[2px] bg-[#fcc201]" />
            Initiated in <span className="text-white font-bold">2011</span>, NITMUN is a premier global forum for formidable delegates. Evolving from <a href="https://www.facebook.com/nitmun/" target="_blank" rel="noopener noreferrer" className="text-[#fcc201] hover:bg-[#fcc201] hover:text-black px-1 font-bold tracking-wide transition-all duration-300 underline underline-offset-4 hover:no-underline">our earliest declassified Facebook archives</a> to now featuring <span className="text-[#fcc201] font-bold">NITMUN AI</span>, its core remains unchanged: diplomacy, debate, and international dialogue. Where leaders are forged, and crises are averted.
          </motion.div>
          


        </div>
      </div>
    </div>
  );
}
