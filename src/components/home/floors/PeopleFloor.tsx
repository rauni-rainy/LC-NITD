import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const PANELS = [
  {
    label: 'Present',
    title: 'The Team',
    sub: 'The current voices driving the Literary Circle forward.',
    cta: 'Meet the Team',
    href: '/team',
    bg: '#1a1614',
    accent: '#fcc201',
    shadowColor: '#fcc201',
  },
  {
    label: 'Legacy',
    title: 'Our Alumni',
    sub: 'Those who built the foundation and inspire each generation.',
    cta: 'Discover Alumni',
    href: '/alumni',
    bg: '#232020',
    accent: '#e08585',
    shadowColor: '#e08585',
  },
];

const MARQUEE = Array(8).fill('TEAM • ALUMNI • LITERARY CIRCLE • LEGACY • PEOPLE • ').join('');

export function PeopleFloor({ isActive }: { isActive: boolean }) {
  return (
    <div className="w-full h-full relative overflow-hidden flex flex-col md:flex-row">

      {/* Outer invisible Marquee removed to place dynamic textures directly into panels */}

      {PANELS.map((panel, i) => (
        <motion.div
          key={panel.title}
          className="flex-1 relative flex flex-col justify-between px-6 md:px-10 py-8 overflow-hidden"
          style={{ background: panel.bg }}
          initial={{ opacity: 0, x: i === 0 ? -60 : 60 }}
          animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: i === 0 ? -60 : 60 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
        >
          {/* Separator line */}
          {i === 0 && (
            <div className="hidden md:block absolute right-0 top-0 bottom-0 w-[4px] bg-black z-20" />
          )}

          {/* =========================================
              DYNAMIC TEXTURED BACKGROUNDS
              ========================================= */}
          {/* Brutalist Dot Grid */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-[0.15] z-0"
            style={{
              backgroundImage: `radial-gradient(${panel.accent} 2.5px, transparent 2.5px)`,
              backgroundSize: '48px 48px'
            }}
          />

          {/* Brutalist Diagonal Running Marquee */}
          <motion.div 
            className="absolute top-[40%] md:top-1/2 left-1/2 w-[200%] h-20 md:h-28 -translate-x-[50%] -translate-y-[50%] -rotate-[15deg] bg-black/40 flex items-center overflow-hidden z-0 pointer-events-none border-y-[4px]"
            style={{ borderColor: `${panel.accent}30` }}
            initial={{ opacity: 0 }}
            animate={isActive ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.5 + i * 0.2 }}
          >
            <div 
              className={`whitespace-nowrap font-staatliches text-5xl md:text-7xl tracking-widest uppercase opacity-20 flex gap-8 items-center ${i === 0 ? 'animate-marquee' : 'animate-marquee-slow'}`} 
              style={{ color: panel.accent }}
            >
              {[...Array(10)].map((_, idx) => (
                <span key={idx}>{panel.title} • {panel.cta} • </span>
              ))}
            </div>
          </motion.div>

          {/* Top Right Lettermark */}
          <div className="absolute top-12 right-6 md:top-16 md:right-10 z-0 opacity-[0.15] pointer-events-none">
             <span 
               className="font-staatliches text-[8rem] md:text-[14rem] leading-none text-transparent" 
               style={{ WebkitTextStroke: `4px ${panel.accent}` }}
             >
               {i === 0 ? 'TM' : 'AL'}
             </span>
          </div>

          {/* Bottom Right Giant Number Watermark */}
          <div className="absolute -bottom-10 -right-6 md:-bottom-24 md:-right-10 pointer-events-none select-none opacity-[0.07] z-0 overflow-hidden mix-blend-overlay">
            <span 
              className="font-staatliches text-[15rem] md:text-[25rem] lg:text-[40rem] leading-none text-transparent" 
              style={{ WebkitTextStroke: `8px ${panel.accent}` }}
            >
              {i === 0 ? '01' : '02'}
            </span>
          </div>

          <div className={`relative z-10 flex flex-col h-full justify-center items-center text-center ${i === 1 ? 'pb-24 md:pb-0' : ''}`}>

            {/* Tag */}
            <motion.div
              className="flex items-center justify-center gap-3 mb-6 md:mb-8"
              initial={{ opacity: 0, y: -12 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
            >
              <div className="w-4 h-4 border-[2px]" style={{ borderColor: panel.accent, transform: 'rotate(45deg)' }} />
              <span className="font-antonio text-sm tracking-[0.4em] uppercase" style={{ color: panel.accent }}>{panel.label}</span>
            </motion.div>

            {/* Title */}
            <div className="hidden md:flex overflow-hidden flex-col justify-center items-center">
              <div className="overflow-hidden mb-1 md:mb-2">
                <motion.h2
                  className="font-staatliches text-white uppercase leading-[0.85] tracking-tight"
                  style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)' }}
                  initial={{ y: '110%' }}
                  animate={isActive ? { y: 0 } : { y: '110%' }}
                  transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.15 + i * 0.1 }}
                >
                  {panel.title.split(' ')[0]}
                </motion.h2>
              </div>
              <div className="overflow-hidden">
                <motion.h2
                  className="font-staatliches uppercase leading-[0.85] tracking-tight"
                  style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)', color: panel.accent }}
                  initial={{ y: '110%' }}
                  animate={isActive ? { y: 0 } : { y: '110%' }}
                  transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.25 + i * 0.1 }}
                >
                  {panel.title.includes(' ') ? panel.title.split(' ').slice(1).join(' ') : ''}
                </motion.h2>
              </div>
            </div>

            {/* Rule */}
            <motion.div
              className="w-1/3 max-w-[150px] h-[3px] my-5 md:my-6"
              style={{ background: `linear-gradient(to right, transparent, ${panel.accent}, transparent)` }}
              initial={{ scaleX: 0, transformOrigin: 'center' }}
              animate={isActive ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.7, delay: 0.45 + i * 0.1 }}
            />

            {/* Sub + CTA */}
            <div className={`flex flex-col items-center ${i === 1 ? '-translate-y-2 md:translate-y-0' : ''}`}>
              <motion.p
                className="font-antonio text-zinc-300 text-[1.1rem] md:text-2xl leading-relaxed mb-6 md:mb-8 max-w-sm px-4 md:px-0"
                initial={{ opacity: 0, y: 12 }}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
              >
                {panel.sub}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ delay: 0.75 + i * 0.1, duration: 0.5 }}
              >
                <Link to={panel.href}>
                  <div
                    className="inline-block font-staatliches text-2xl tracking-widest uppercase px-10 py-4 border-[4px] border-black shadow-[5px_6px_0_#000] hover:-translate-y-1 hover:-translate-x-1 active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-150"
                    style={{ background: panel.accent, color: '#000', boxShadow: `5px 6px 0 #000` }}
                    onMouseEnter={e => (e.currentTarget.style.boxShadow = `7px 9px 0 #000`)}
                    onMouseLeave={e => (e.currentTarget.style.boxShadow = `5px 6px 0 #000`)}
                  >
                    {panel.cta} →
                  </div>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
