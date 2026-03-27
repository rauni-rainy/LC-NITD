import { motion } from 'framer-motion';

export function PromFloor({ isActive }: { isActive: boolean }) {
  // Generate some random positions for romantic floating particles
  const particles = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    size: Math.random() * 6 + 2,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden" style={{ background: '#0a050f' }}>
      
      {/* ── ROMANTIC BACKGROUND EFFECTS ── */}
      {/* Soft gradient orbs */}
      <motion.div 
        className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full blur-[120px] mix-blend-screen opacity-40 pointer-events-none z-[1]"
        style={{ background: 'radial-gradient(circle, rgba(235,0,80,0.8) 0%, rgba(20,0,50,0) 70%)' }}
        animate={isActive ? { scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, 30, 0] } : {}}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div 
        className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full blur-[150px] mix-blend-screen opacity-30 pointer-events-none z-[1]"
        style={{ background: 'radial-gradient(circle, rgba(160,30,220,0.6) 0%, rgba(10,0,40,0) 70%)' }}
        animate={isActive ? { scale: [1, 1.3, 1], x: [0, -60, 0], y: [0, -40, 0] } : {}}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div 
        className="absolute top-[40%] left-[60%] w-[40vw] h-[40vw] rounded-full blur-[100px] mix-blend-screen opacity-20 pointer-events-none z-[1]"
        style={{ background: 'radial-gradient(circle, rgba(252,194,1,0.5) 0%, rgba(0,0,0,0) 70%)' }}
        animate={isActive ? { scale: [1, 1.5, 1], opacity: [0.1, 0.3, 0.1] } : {}}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
      />

      {/* Floating Dust/Stars */}
      <div className="absolute inset-0 pointer-events-none z-[2]">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-white blur-[1px]"
            style={{
              width: p.size,
              height: p.size,
              left: p.left,
              top: p.top,
              opacity: 0.1,
            }}
            animate={isActive ? {
              y: ['-20vh', '20vh'],
              x: ['-10vw', '10vw'],
              opacity: [0, 0.6, 0],
              scale: [0.5, 1.5, 0.5],
            } : {}}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="flex-1 relative z-10 flex flex-col justify-center items-center px-6 md:px-16 pt-[80px] md:pt-[100px] pb-6 text-center">
        
        {/* Top Label */}
        <motion.div
          className="flex flex-col items-center gap-3 mb-6 md:mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="font-antonio text-[#ff4d85] text-xs md:text-sm tracking-[0.4em] uppercase font-bold bg-[#ff4d85]/10 px-4 py-1 rounded-full border border-[#ff4d85]/20 backdrop-blur-md">
            A Night to Remember
          </div>
        </motion.div>

        {/* Title */}
        <div className="relative mb-6 md:mb-12 w-full max-w-[90vw]">
          {/* Neon Glow Behind Text */}
          <motion.div
            className="absolute inset-0 blur-[40px] opacity-40 mix-blend-screen -z-10"
            style={{ background: 'radial-gradient(ellipse at center, #ff4d85 0%, transparent 70%)' }}
            animate={isActive ? { opacity: [0.2, 0.5, 0.2], scale: [0.9, 1.1, 0.9] } : {}}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          
          <motion.h1
            className="font-staatliches text-transparent bg-clip-text drop-shadow-[0_2px_10px_rgba(255,77,133,0.3)] leading-[0.8] uppercase"
            style={{ 
              backgroundImage: 'linear-gradient(to bottom, #ffffff, #ffb3c6)',
              fontSize: 'clamp(5rem, 18vw, 15rem)',
              WebkitTextStroke: '1px rgba(255, 77, 133, 0.2)',
            }}
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
            animate={isActive ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : { opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
            transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            PROM
          </motion.h1>

          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[2px] bg-gradient-to-r from-transparent via-[#ff4d85] to-transparent opacity-50 mix-blend-screen pointer-events-none"
            initial={{ scaleX: 0 }}
            animate={isActive ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1.5, delay: 0.8, ease: 'circOut' }}
          />
        </div>

        {/* Content Box */}
        <motion.div
          className="max-w-3xl relative backdrop-blur-sm bg-black/20 border border-white/5 p-8 md:p-12 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Subtle inside glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
          
          <p className="font-antonio text-white/90 text-sm sm:text-lg md:text-2xl leading-relaxed font-light">
            An evening of elegance, music, and unforgettable memories. Steps perfectly synced, eyes warmly met, and laughter echoing through the hall.
          </p>
          
          <div className="mt-8 pt-8 border-t border-white/10 relative">
            <div className="absolute top-[-1px] left-1/2 -translate-x-1/2 w-24 h-[1px] bg-gradient-to-r from-transparent via-[#ff4d85] to-transparent" />
            
            <p className="font-staatliches text-[#ffb3c6] text-xl md:text-3xl tracking-widest uppercase mb-2">
              Conducted during RECSTACY
            </p>
            <p className="font-antonio text-white/50 text-xs md:text-sm tracking-[0.2em] uppercase">
              The Annual Cultural Fest of NIT Durgapur
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
