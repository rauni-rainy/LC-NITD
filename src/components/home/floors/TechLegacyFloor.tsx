import { motion } from 'framer-motion';

export function TechLegacyFloor({ isActive }: { isActive: boolean }) {
  return (
    <div className="w-full h-full relative overflow-hidden flex flex-col justify-center items-center text-center px-6 pt-[80px] md:pt-[100px] pb-[60px]" style={{ background: '#050706' }}>
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.15] z-0"
        style={{
          backgroundImage: `linear-gradient(#00ff41 1px, transparent 1px), linear-gradient(90deg, #00ff41 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
          backgroundPosition: 'center center',
          perspective: '1000px',
          transform: 'rotateX(20deg) scale(1.1)',
          transformOrigin: 'top center'
        }}
      />
      
      {/* Glow overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050706_80%)] z-0 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center max-w-4xl w-full my-auto">

        <motion.h2
          className="font-staatliches text-6xl md:text-[8rem] lg:text-[10rem] text-transparent uppercase leading-[0.8] tracking-wider mb-6 md:mb-10 drop-shadow-[0_0_25px_rgba(0,255,65,0.3)]"
          style={{ WebkitTextStroke: '2px #00ff41' }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <span className="text-white" style={{ WebkitTextStroke: '0px' }}>TECH</span> LEGACY
        </motion.h2>

        <motion.div
          className="bg-[#0a0f0d]/90 border-[2px] border-[#00ff41]/40 p-5 md:p-8 backdrop-blur-xl mb-8 md:mb-12 text-left w-full shadow-[0_0_40px_rgba(0,255,65,0.08)] relative overflow-hidden group hover:border-[#00ff41]/80 transition-colors duration-500"
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {/* Glitch line effect */}
          <div className="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-[#00ff41]/10 to-transparent skew-x-[-30deg] group-hover:animate-[glitch_1.5s_ease-in-out_infinite]" />

          <p className="font-mono text-zinc-300 text-sm md:text-lg leading-relaxed mb-4 md:mb-6">
            <span className="text-[#00ff41] font-bold mr-2">&gt;</span> Our first digital footprint was successfully deployed back in <span className="text-black font-bold bg-[#00ff41] px-1.5 py-0.5 ml-1 inline-block transform -skew-x-[10deg]">2007</span>.
          </p>
          <p className="font-mono text-zinc-300 text-sm md:text-lg leading-relaxed mb-4 md:mb-6 border-l-2 border-[#00ff41]/30 pl-4 ml-2 md:ml-4">
            <span className="text-[#00ff41] font-bold mr-2">&gt;</span> To put that in perspective, <span className="text-white font-bold underline decoration-[#00ff41]/50 underline-offset-4">GitHub</span> didn't even exist until 2008.
          </p>
          <p className="font-mono text-zinc-400 text-xs md:text-base leading-relaxed pt-2">
            <span className="text-[#00ff41] animate-pulse bg-[#00ff41] w-2 h-4 inline-block align-middle mr-2"></span> What started then has only grown — refined through every shift, trend, and disruption the digital world has thrown since.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.5, delay: 1 }}
        >
          <a 
            href="https://lcnitdgp.github.io/LC-Original-Website/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center font-staatliches text-xl md:text-2xl tracking-widest uppercase px-8 md:px-12 py-4 md:py-5 bg-transparent text-[#00ff41] border-[3px] border-[#00ff41] shadow-[4px_4px_0_#00ff41] md:shadow-[6px_6px_0_#00ff41] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[8px_8px_0_#00ff41] md:hover:shadow-[10px_10px_0_#00ff41] active:translate-y-1 active:translate-x-1 active:shadow-none transition-all duration-200 overflow-hidden"
          >
            <div className="absolute inset-0 bg-[#00ff41] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out z-0" />
            <span className="relative z-10 flex items-center gap-3 group-hover:text-black transition-colors duration-200">
              Access 2007 Website
              <svg className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </span>
          </a>
        </motion.div>
      </div>

    </div>
  );
}
