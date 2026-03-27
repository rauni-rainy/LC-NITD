import { motion } from 'framer-motion';

const MARQUEE = Array(12).fill('TEDx NITDURGAPUR • INNOVATION • INSPIRATION • TRANSFORMATION • ').join('');

export function TedxFloor({ isActive }: { isActive: boolean }) {
  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden" style={{ background: '#0a0a0a' }}>
      
      {/* ── BACKGROUND GRID ── */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] z-[1]" style={{
        backgroundImage: `linear-gradient(#eb0028 1px, transparent 1px), linear-gradient(90deg, #eb0028 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
        backgroundPosition: 'center center',
      }} />

      {/* ── MASSIVE 'X' BACKGROUND BLEED ── */}
      <motion.div
        className="absolute top-1/2 left-[60%] -translate-y-1/2 -translate-x-1/2 font-staatliches text-[#eb0028] opacity-10 pointer-events-none z-[0] leading-none select-none"
        style={{ fontSize: '150vh' }}
        initial={{ scale: 0.8, rotate: -15 }}
        animate={isActive ? { scale: 1, rotate: 0 } : { scale: 0.8, rotate: -15 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      >
        x
      </motion.div>

      {/* ── MAIN CONTENT ── */}
      <div className="flex-1 relative z-10 flex flex-col justify-center px-6 md:px-16 lg:px-24">
        
        <div className="max-w-[1500px] w-full mx-auto relative flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 lg:gap-20">
          
          {/* LEFT COLUMN: Logo & Subtitle */}
          <div className="flex-1">
            {/* ── TEDx EXACT LOGO TYPOGRAPHY RECREATION ── */}
            <div className="relative mb-2 md:mb-6 flex flex-col items-start gap-1 md:gap-4">
              
              <motion.div
                className="flex items-baseline"
                initial={{ opacity: 0, y: 50 }}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="font-black text-[#eb0028] tracking-tighter" style={{ fontFamily: 'Helvetica, Arial, sans-serif', fontSize: 'clamp(4rem, 12vw, 10rem)', lineHeight: 0.8 }}>
                  TED
                </span>
                <span className="font-black text-[#eb0028]" style={{ fontFamily: 'Helvetica, Arial, sans-serif', fontSize: 'clamp(2.5rem, 7.5vw, 6rem)', lineHeight: 0.8, transform: 'translateY(-25%)' }}>
                  x
                </span>
              </motion.div>

              <motion.div
                className="font-normal text-white tracking-tight"
                style={{ fontFamily: 'Helvetica, Arial, sans-serif', fontSize: 'clamp(2rem, 6vw, 5rem)', lineHeight: 0.8, marginTop: '-0.2em' }}
                initial={{ opacity: 0, x: -50 }}
                animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                NITDurgapur
              </motion.div>
            </div>

            <motion.div
              className="font-antonio text-[#eb0028] font-bold text-sm md:text-2xl tracking-[0.1em] uppercase pl-1"
              initial={{ opacity: 0 }}
              animate={isActive ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              x = independently organized TED event.
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Ideas Worth Spreading & Desc */}
          <div className="flex-1 lg:max-w-xl xl:max-w-2xl flex flex-col items-start lg:items-end mt-6 lg:mt-0 pt-0 md:pt-10">
            
            <motion.div
              className="font-staatliches tracking-widest uppercase mb-4 md:mb-10 lg:text-right"
              style={{
                 fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                 lineHeight: 0.9,
              }}
              initial={{ opacity: 0, x: 50 }}
              animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="text-transparent" style={{ WebkitTextStroke: '2px rgba(255, 255, 255, 0.3)' }}>Ideas Worth</div>
              <div className="text-[#eb0028] drop-shadow-[0_0_15px_rgba(235,0,40,0.4)] mt-1">Spreading.</div>
            </motion.div>

            <motion.div
              className="font-antonio text-white/70 text-sm sm:text-base md:text-xl leading-relaxed max-w-lg lg:text-right relative pr-0 lg:pr-8"
              initial={{ opacity: 0, y: 30 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <div className="absolute top-0 right-0 hidden lg:block w-[3px] h-full bg-gradient-to-b from-[#eb0028] via-[#eb0028]/50 to-transparent rounded-full" />
              
              At <strong className="text-white">TEDxNITDurgapur</strong>, we bring together visionaries, thinkers, and creators to share concepts that inspire and challenge the status quo. 
              <br className="hidden md:block"/><br className="hidden md:block"/>
              <span className="text-white/90 inline-block mt-2 md:mt-0">Join us for a day of powerful talks and transformative conversations.</span>
            </motion.div>

          </div>
          
        </div>
      </div>

      {/* ── SCROLLING CLASSIFICATION TAPES (MOVED TO BOTTOM) ── */}
      <div className="absolute bottom-4 md:bottom-12 left-[-10%] w-[120%] h-10 md:h-12 bg-[#eb0028] flex items-center z-[4] rotate-[-2deg] shadow-[0_0_20px_rgba(235,0,40,0.5)]">
        <div className="font-staatliches text-white text-2xl md:text-3xl tracking-widest uppercase whitespace-nowrap animate-marquee">
          {MARQUEE}
        </div>
      </div>
    </div>
  );
}
