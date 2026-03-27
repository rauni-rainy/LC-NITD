import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const MARQUEE = Array(10).fill('THE CHRONICLE • BLOG • THE LITERARY CIRCLE • WRITING • WORDS • STORIES • ').join('');

export function BlogFloor({ isActive }: { isActive: boolean }) {
  const yourVoiceBox = (
    <Link to="/blog" className="block w-full max-w-lg">
      <motion.div
        className="bg-[#fdfbf9] border-[3px] md:border-[4px] border-black p-5 sm:p-8 md:p-12 shadow-[6px_8px_0_#fcc201] md:shadow-[12px_16px_0_#fcc201] rotate-[1deg] w-full"
        initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
        animate={isActive ? { opacity: 1, scale: 1, rotate: 1 } : { opacity: 0, scale: 0.9, rotate: -2 }}
        transition={{ duration: 0.8, delay: 0.4, type: 'spring' }}
        whileHover={{ scale: 1.02, rotate: 0 }}
      >
        <div className="font-staatliches text-[#b91c1c] text-3xl sm:text-4xl md:text-5xl leading-none mb-3 md:mb-5 tracking-wide uppercase">
          Your Voice, <br /> Our Platform
        </div>
        
        <p className="font-antonio text-black/80 text-sm sm:text-base md:text-xl leading-relaxed mb-4 md:mb-10">
          The Chronicle is an open canvas for everyone at NIT Durgapur. Whether it's a profound poem, a gripping short story, or a bold opinion piece—if you have something to say, we want to publish it. 
          <br className="block md:hidden" /><br />
          <strong>Step up to the mic. Let your words echo.</strong>
        </p>

        <div className="inline-flex items-center gap-3 md:gap-5 group cursor-pointer w-full mt-1 md:mt-0">
          <div className="w-10 h-10 md:w-16 md:h-16 shrink-0 rounded-full bg-black border-[2px] md:border-[3px] border-black text-[#fcc201] flex items-center justify-center text-xl md:text-3xl group-hover:bg-[#fcc201] group-hover:text-black transition-all shadow-[3px_3px_0_rgba(0,0,0,0.2)] md:shadow-[4px_4px_0_rgba(0,0,0,0.2)]">
            +
          </div>
          <div className="font-staatliches text-lg sm:text-2xl md:text-3xl tracking-widest uppercase text-black group-hover:text-[#b91c1c] transition-colors border-b-[2px] md:border-b-[3px] border-transparent group-hover:border-[#b91c1c] pb-1">
            Submit Your Piece
          </div>
        </div>
      </motion.div>
    </Link>
  );

  return (
    <div className="w-full h-full relative overflow-hidden flex flex-col" style={{ background: '#f2ede8' }}>

      {/* ── MARQUEE BACKGROUND (INK ON PAPER) ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.07] z-0 flex flex-col justify-around py-16">
        <div className="whitespace-nowrap text-black text-6xl md:text-8xl font-staatliches uppercase animate-marquee">{MARQUEE}</div>
        <div className="whitespace-nowrap text-black text-5xl md:text-7xl font-staatliches uppercase animate-marquee-slow" style={{ animationDirection: 'reverse' }}>{MARQUEE}</div>
        <div className="whitespace-nowrap text-black text-6xl md:text-8xl font-staatliches uppercase animate-marquee-slower">{MARQUEE}</div>
      </div>

      {/* Paper lines */}
      <div className="absolute inset-0 z-0 pointer-events-none" style={{
        backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.06) 0px, rgba(0,0,0,0.06) 1px, transparent 1px, transparent 38px)',
      }} />

      {/* Legacy double red rule removed — we will use a vertical strut instead */}

      {/* NEW EDITORIAL CONTENT REDESIGN */}
      <div className="relative z-10 flex-1 flex flex-col lg:flex-row px-5 md:px-12 pt-[60px] md:pt-[100px] lg:pt-[140px] pb-6 md:pb-16 lg:pb-32 gap-6 md:gap-10 lg:gap-16 max-w-[1800px] mx-auto w-full">
        
        {/* LEFT COLUMN: Mega Typography & Manifesto */}
        <div className="flex-1 flex flex-col justify-start border-l-[5px] md:border-l-[10px] border-[#b91c1c] pl-5 md:pl-10 relative">
          
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#b91c1c] opacity-5 rounded-full blur-3xl animate-pulse pointer-events-none" />

          <div>
             <motion.div
               className="flex items-center gap-3 md:gap-4 mb-3 md:mb-6 lg:mb-10"
               initial={{ opacity: 0, x: -20 }}
               animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
               transition={{ duration: 0.6 }}
             >
               <div className="h-[2px] md:h-[3px] w-8 md:w-12 bg-black" />
               <span className="font-antonio text-black text-xs md:text-base tracking-[0.4em] uppercase font-bold">The Literary Circle</span>
             </motion.div>

             <motion.div
               className="font-staatliches text-black leading-[0.75] uppercase tracking-tighter"
               initial={{ opacity: 0, y: 40 }}
               animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
               transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
             >
               <div className="text-3xl md:text-6xl text-[#b91c1c] mb-1 tracking-widest">The</div>
               <div style={{ fontSize: 'clamp(4rem, 13vw, 13rem)' }} className="hover:text-[#b91c1c] transition-colors duration-500 cursor-default">Chronicle</div>
             </motion.div>

             <motion.p
               className="hidden lg:block mt-6 md:mt-8 font-antonio text-black/80 text-lg md:text-2xl leading-relaxed max-w-lg border-l-[3px] border-black/20 pl-5"
               initial={{ opacity: 0 }}
               animate={isActive ? { opacity: 1 } : { opacity: 0 }}
               transition={{ delay: 0.4, duration: 0.8 }}
             >
               Words construct worlds and deconstruct realities. Our members write fiction, poetry, opinion, and everything in between — <span className="text-black font-bold bg-[#b91c1c]/10 px-1">unfiltered, unabashed, and unapologetically honest.</span>
             </motion.p>

             <div className="block lg:hidden mt-5 md:mt-8 pr-2 sm:pr-4 w-full relative z-10">
               {yourVoiceBox}
             </div>
          </div>

          {/* Buttons row */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 md:gap-5 mt-5 sm:mt-8 md:mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.6 }}
          >
             <Link to="/blog">
               <div className="font-staatliches text-lg md:text-2xl tracking-widest uppercase px-6 md:px-10 py-3 md:py-5 bg-black text-[#f2ede8] border-[3px] md:border-[4px] border-black shadow-[4px_6px_0_#b91c1c] md:shadow-[6px_8px_0_#b91c1c] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[6px_8px_0_#b91c1c] md:hover:shadow-[8px_10px_0_#b91c1c] active:translate-y-1 active:translate-x-1 active:shadow-none transition-all duration-200 text-center">
                 Explore Blogs →
               </div>
             </Link>
          </motion.div>

        </div>

        {/* RIGHT COLUMN: Open Invitation */}
        <div className="hidden lg:flex w-full lg:w-[45%] flex-col justify-center lg:items-end mt-12 lg:mt-0 relative z-10 cursor-pointer">
          {yourVoiceBox}
        </div>

      </div>
    </div>
  );
}
