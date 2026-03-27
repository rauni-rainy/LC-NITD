import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import verveLogo from '../../../assets/home-page/verve-logog.jpeg';

const MARQUEE = Array(12).fill('EVENTS • FUN • MADNESS • CREATIVITY • TREASURE HUNT • WILDCARD • ARCANUM • OPEN MIC • JUDICOR • VALDRATH • LITERATI • ').join('');
const EVENTS = ['TREASURE HUNT', 'WILDCARD', 'ARCANUM', 'OPEN MIC', 'JUDICOR', 'VALDRATH', 'LITERATI'];

export function VerveFloor({ isActive }: { isActive: boolean }) {
  return (
    <div className="w-full h-full relative overflow-hidden flex flex-col md:flex-row pt-[120px] lg:pt-[160px] pb-16 lg:pb-32" style={{ background: '#080808' }}>

      {/* GRAIN REMOVED FOR PERFORMANCE */}

      {/* ── DIAGONAL BACKGROUND SLASHES ── */}
      <motion.div 
        className="absolute w-[150vw] h-[200vh] bg-[#1a110d] z-0 pointer-events-none origin-bottom-left"
        initial={{ rotate: 15, x: '-150%' }}
        animate={isActive ? { rotate: 15, x: '-60%' } : { rotate: 15, x: '-150%' }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      />
      
      <motion.div 
        className="absolute w-[150vw] h-2 bg-[#fcc201] z-[2] pointer-events-none origin-bottom-left blur-[1px]"
        initial={{ rotate: 15, x: '-150%' }}
        animate={isActive ? { rotate: 15, x: '-60%' } : { rotate: 15, x: '-150%' }}
        transition={{ duration: 1.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        style={{ top: '50%' }}
      />

      {/* ── MASSIVE LOGO BLEED ── */}
      <motion.div
        className="absolute bottom-[-10%] right-[-15%] md:right-[-10%] w-[120vw] md:w-[70vw] h-[100vh] md:h-[120vh] max-w-[1000px] max-h-[1200px] opacity-[0.25] mix-blend-screen z-[4] pointer-events-none"
        initial={{ rotate: -5, scale: 0.9 }}
        animate={isActive ? { rotate: 0, scale: 1 } : { rotate: -5, scale: 0.9 }}
        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
      >
        <img src={verveLogo} alt="" className="w-full h-full object-contain filter grayscale contrast-200 brightness-150" />
        <div className="absolute inset-0 bg-[#fcc201] mix-blend-multiply" />
      </motion.div>

      {/* ── RIGHT HALF: High-Voltage Typographic content ── */}
      <div className="flex-1 relative z-10 flex flex-col justify-start md:justify-center px-6 md:px-12 py-2">
        
        {/* Scrolling Tape BG */}
        <div className="absolute top-[20%] right-[-10%] w-[120%] h-16 bg-[#fcc201] text-black font-staatliches text-5xl flex items-center opacity-10 rotate-[4deg] mix-blend-screen pointer-events-none">
           <div className="whitespace-nowrap animate-marquee">{MARQUEE}</div>
        </div>

        <div className="absolute bottom-[20%] right-[-10%] w-[120%] h-16 bg-[#ff4a4a] text-black font-staatliches text-5xl flex items-center opacity-10 rotate-[-4deg] mix-blend-screen pointer-events-none">
           <div className="whitespace-nowrap animate-marquee-slower" style={{ animationDirection: 'reverse' }}>{MARQUEE}</div>
        </div>

        <div className="relative z-10 max-w-[85rem] mt-2 md:mt-0">
          
          {/* Futuristic Label */}
          <motion.div
            className="inline-flex items-center gap-2 mb-3 bg-white/5 border border-white/10 px-3 py-1 rounded backdrop-blur-sm"
            initial={{ opacity: 0, x: 20 }}
            animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="w-[6px] h-[6px] bg-[#fcc201] rounded-full animate-pulse" />
            <span className="font-antonio text-white/70 text-[10px] md:text-xs tracking-[0.3em] uppercase">Annual Fest</span>
          </motion.div>

          {/* Title Row with Link Button */}
          <div className="flex flex-col lg:flex-row lg:items-end gap-x-8 mb-4">
            
            <div className="relative cursor-default group shrink-0" style={{ perspective: '1000px' }}>
              {/* Background offset duplicate (Red) */}
              <motion.div
                className="absolute font-staatliches uppercase leading-[0.8] text-[#ff2a2a] blur-[2px] opacity-70"
                style={{ fontSize: 'clamp(5rem, 16vw, 15rem)', top: '4px', left: '-6px', zIndex: 0 }}
                initial={{ opacity: 0, x: -30 }}
                animate={isActive ? { opacity: 0.8, x: -6 } : { opacity: 0, x: -30 }}
                transition={{ duration: 0.8, delay: 0.5, type: 'spring' }}
              >
                VERVE
              </motion.div>
              
              {/* Background offset duplicate (Cyan/Blue hack for pure RGB split effect) */}
              <motion.div
                className="absolute font-staatliches uppercase leading-[0.8] text-[#00f0ff] blur-[2px] opacity-50"
                style={{ fontSize: 'clamp(5rem, 16vw, 15rem)', top: '-4px', left: '6px', zIndex: 0 }}
                initial={{ opacity: 0, x: 30 }}
                animate={isActive ? { opacity: 0.6, x: 6 } : { opacity: 0, x: 30 }}
                transition={{ duration: 0.8, delay: 0.6, type: 'spring' }}
              >
                VERVE
              </motion.div>

              {/* Main Crisp Foreground Layer (Gold/White gradient) */}
              <motion.div
                className="font-staatliches uppercase leading-[0.8]"
                style={{ 
                  fontSize: 'clamp(5rem, 16vw, 15rem)',
                  background: 'linear-gradient(135deg, #ffffff 0%, #fcc201 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  position: 'relative',
                  zIndex: 2,
                }}
                initial={{ y: 50, opacity: 0, rotateX: 45 }}
                animate={isActive ? { y: 0, opacity: 1, rotateX: 0 } : { y: 50, opacity: 0, rotateX: 45 }}
                transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
              >
                VERVE
              </motion.div>
            </div>

            {/* CTA Button placed right next to VERVE text block */}
            <motion.div
              className="mt-4 lg:mt-0 lg:mb-3 shrink-0"
              initial={{ opacity: 0, x: -20 }}
              animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ delay: 1.2, duration: 0.5 }}
            >
              <Link to="/verve">
                <div className="group relative inline-flex items-center justify-center font-staatliches text-2xl tracking-widest uppercase px-12 py-4 bg-[#fcc201] text-black overflow-hidden border border-[#fcc201] shadow-[0_0_20px_rgba(252,194,1,0.2)] hover:shadow-[0_0_30px_rgba(252,194,1,0.6)] transition-all duration-300">
                  <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 opacity-100 mix-blend-overlay transition-transform duration-300 ease-out" />
                  <span className="relative z-10 flex items-center gap-3">
                    Enter Fest
                    <svg className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2.5" d="M5 12h14m-7-7l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>

          {/* Description */}
          <motion.p
            className="font-antonio text-zinc-300 text-sm md:text-lg leading-relaxed mb-4 max-w-xl border-l-[3px] border-[#fcc201] pl-4 bg-gradient-to-r from-white/[0.03] to-transparent py-2"
            initial={{ opacity: 0, x: -20 }}
            animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
             Born in <span className="text-white font-bold">2004</span>, Verve is Eastern India's largest literary-cum-youth festival, defining what creativity looks like at its most unrestrained. Come for the events, stay for the energy.
          </motion.p>

          {/* Cyber/Brutalist "Pill" Tags for Events */}
          <motion.div
            className="flex flex-wrap gap-2 md:gap-3 mb-4"
            initial={{ opacity: 0, y: 12 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            {EVENTS.map((event, i) => (
              <motion.div 
                key={event} 
                className="font-antonio text-[9px] md:text-xs font-bold uppercase tracking-[0.2em] px-3 py-1.5 border-[2px] border-white/10 text-white/50 bg-black hover:bg-[#fcc201] hover:text-black hover:border-[#fcc201] hover:scale-105 transition-all duration-300 cursor-default shadow-[3px_3px_0_rgba(255,255,255,0.05)] hover:shadow-[4px_4px_0_rgba(252,194,1,0.5)]"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                transition={{ delay: 0.9 + (i * 0.05), type: 'spring', stiffness: 200, damping: 15 }}
              >
                {event}
              </motion.div>
            ))}
          </motion.div>

          {/* End of content */}

        </div>
      </div>
    </div>
  );
}
