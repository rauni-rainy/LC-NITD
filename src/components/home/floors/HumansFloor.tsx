import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export function HumansFloor({ isActive }: { isActive: boolean }) {
  const [isArchivesModalOpen, setIsArchivesModalOpen] = useState(false);

  return (
    <div className="w-full h-full relative overflow-hidden flex flex-col pt-20" style={{ background: '#0a0a0a' }}>

      {/* ── MASSIVE BACKGROUND WATERMARK ── */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-staatliches text-[#ffffff] opacity-[0.03] select-none pointer-events-none"
        style={{ fontSize: 'clamp(30rem, 80vw, 80rem)', lineHeight: 0.8 }}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={isActive ? { scale: 1, opacity: 0.03 } : { scale: 0.8, opacity: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        HON
      </motion.div>

      {/* GRAIN REMOVED FOR PERFORMANCE */}

      <div className="relative z-10 flex-1 flex flex-col lg:flex-row items-center justify-between px-6 md:px-16 lg:px-24 pb-12 pt-16 md:pt-0 gap-12">

        {/* ── LEFT: TYPOGRAPHY & INFO ── */}
        <div className="w-full lg:w-[45%] flex flex-col justify-center">

          {/* Tag */}
          <motion.div
            className="flex items-center gap-3 mb-6"
            initial={{ opacity: 0, x: -20 }}
            animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="w-3 h-3 bg-[#c23636] rotate-45" />
            <span className="font-antonio text-[#c23636] text-xs md:text-sm tracking-[0.4em] uppercase font-bold">
              Stories from the Campus
            </span>
          </motion.div>

          {/* Title */}
          <div className="mb-6 relative">
            <motion.h2
              className="font-staatliches text-white uppercase leading-[0.85] tracking-tight relative z-10"
              style={{ fontSize: 'clamp(6rem, 15vw, 12rem)' }}
              initial={{ y: 50, opacity: 0 }}
              animate={isActive ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            >
              HON
            </motion.h2>
            {/* Split shadow effect */}
            <motion.h2
              className="absolute top-0 left-0 font-staatliches text-[#c23636] uppercase leading-[0.85] tracking-tight z-0"
              style={{ fontSize: 'clamp(6rem, 15vw, 12rem)' }}
              initial={{ x: 0, opacity: 0 }}
              animate={isActive ? { x: '12px', y: '8px', opacity: 1 } : { x: 0, opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              HON
            </motion.h2>
          </div>

          <motion.div
            className="mb-8"
            initial={{ opacity: 0 }}
            animate={isActive ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <h3 className="font-antonio text-white/80 text-xl md:text-3xl tracking-[0.2em] uppercase mb-4 border-b border-white/10 pb-4 inline-block">
              Humans of NIT Durgapur
            </h3>
            <p className="font-antonio text-zinc-400 text-sm md:text-lg leading-relaxed max-w-md">
              Every person is a story worth telling. We capture the untold legends, extraordinary experiences, and quiet struggles of individuals on campus — the achievers, the dreamers, the builders.
            </p>
          </motion.div>

          {/* Direct Link Button */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 sm:items-center mt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <a
              href="https://www.instagram.com/humansofnitdgp/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-between sm:justify-center gap-4 bg-white hover:bg-[#c23636] px-8 py-3 transition-colors duration-300 border-[3px] border-black shadow-[6px_6px_0_#c23636] active:translate-x-1 active:translate-y-1 active:shadow-none w-fit"
            >
              <span className="font-staatliches text-black group-hover:text-white text-xl tracking-widest uppercase transition-colors">
                Read on Instagram
              </span>
              <svg className="w-5 h-5 text-black group-hover:text-white transition-colors group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>

            {/* Mobile Featured Archives Button */}
            <button
              onClick={() => setIsArchivesModalOpen(true)}
              className="lg:hidden group inline-flex items-center justify-between sm:justify-center gap-4 bg-transparent border-[2px] border-white/20 hover:border-white/50 px-6 py-3 transition-colors duration-300 w-fit"
            >
              <span className="font-staatliches text-white/80 group-hover:text-white text-xl tracking-widest uppercase transition-colors">
                Featured Archives
              </span>
              <svg className="w-5 h-5 text-white/50 group-hover:text-white transition-colors group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </motion.div>

        </div>

        {/* ── RIGHT: EDITORIAL ARCHIVE MENU (Desktop Only) ── */}
        <div className="hidden lg:flex w-full lg:w-[50%] flex-col justify-center lg:pl-12 relative z-20">

          <div className="mb-6 font-antonio text-white/40 text-sm tracking-[0.3em] uppercase border-b border-white/10 pb-2">
            Featured Archives
          </div>

          {/* Reel / Video Link */}
          <motion.a
            href="https://www.instagram.com/reel/C-P34bDyOTd/?igsh=MW5kYzE2M3llZjB6ZA=="
            target="_blank"
            rel="noreferrer"
            className="group block border-b border-white/10 py-6 md:py-8 relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.3 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#c23636]/20 to-transparent -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out z-0" />
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <span className="font-staatliches text-5xl md:text-7xl text-white/10 group-hover:text-[#c23636] transition-colors leading-none">
                  01
                </span>
                <div className="flex flex-col mt-2">
                  <span className="font-staatliches text-2xl md:text-4xl text-white tracking-wide group-hover:text-white transition-colors leading-none">
                    NITDGP Football Team Interview
                  </span>
                  <span className="font-antonio text-zinc-500 text-xs md:text-sm tracking-widest uppercase mt-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    Featured Reel
                  </span>
                </div>
              </div>
              <svg className="w-8 h-8 text-white/20 group-hover:text-white group-hover:-rotate-45 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </motion.a>

          {/* Post Link 1 */}
          <motion.a
            href="https://www.instagram.com/p/C7_DeovSaIz/?igsh=Y245ZmwzeXNnbWo0"
            target="_blank"
            rel="noreferrer"
            className="group block border-b border-white/10 py-6 md:py-8 relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.4 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out z-0" />
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <span className="font-staatliches text-5xl md:text-7xl text-white/10 group-hover:text-white transition-colors leading-none">
                  02
                </span>
                <div className="flex flex-col mt-2">
                  <span className="font-staatliches text-2xl md:text-4xl text-white/80 tracking-wide group-hover:text-white transition-colors leading-none">
                    Prof. Nirmal Kumar Roy
                  </span>
                  <span className="font-antonio text-zinc-500 text-xs md:text-sm tracking-widest uppercase mt-2">
                    Post
                  </span>
                </div>
              </div>
              <svg className="w-8 h-8 text-white/20 group-hover:text-white group-hover:-rotate-45 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </motion.a>

          {/* Post Link 2 */}
          <motion.a
            href="https://www.instagram.com/humansofnitdgp/"
            target="_blank"
            rel="noreferrer"
            className="group block border-b border-white/10 py-6 md:py-8 relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.5 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out z-0" />
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <span className="font-staatliches text-5xl md:text-7xl text-white/10 group-hover:text-white transition-colors leading-none">
                  03
                </span>
                <div className="flex flex-col mt-2">
                  <span className="font-staatliches text-2xl md:text-4xl text-white/80 tracking-wide group-hover:text-white transition-colors leading-none">
                    Explore More Stories
                  </span>
                  <span className="font-antonio text-zinc-500 text-xs md:text-sm tracking-widest uppercase mt-2">
                    Instagram Archive
                  </span>
                </div>
              </div>
              <svg className="w-8 h-8 text-white/20 group-hover:text-white group-hover:-rotate-45 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </motion.a>

        </div>

      </div>

      {/* ── MOBILE FEATURED ARCHIVES MODAL ── */}
      <AnimatePresence>
        {isArchivesModalOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/90 backdrop-blur-md p-4 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsArchivesModalOpen(false)}
          >
            <motion.div
              className="bg-[#0a0a0a] border border-white/10 w-full max-w-md p-6 pb-8 relative flex flex-col max-h-[85vh] overflow-y-auto"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-2">
                <div className="font-antonio text-white/40 text-sm tracking-[0.3em] uppercase">
                  Featured Archives
                </div>
                <button
                  onClick={() => setIsArchivesModalOpen(false)}
                  className="text-zinc-500 hover:text-white transition-colors"
                  aria-label="Close modal"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Reel / Video Link */}
              <a
                href="https://www.instagram.com/reel/C-P34bDyOTd/?igsh=MW5kYzE2M3llZjB6ZA=="
                target="_blank"
                rel="noreferrer"
                className="group block border-b border-white/5 py-5 relative overflow-hidden"
              >
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="font-staatliches text-4xl text-white/10 group-hover:text-[#c23636] transition-colors leading-none">
                      01
                    </span>
                    <div className="flex flex-col mt-1">
                      <span className="font-staatliches text-xl text-white tracking-wide group-hover:text-[#c23636] transition-colors leading-none">
                        NITDGP Football Team Interview
                      </span>
                      <span className="font-antonio text-zinc-500 text-xs tracking-widest uppercase mt-1 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                        Featured Reel
                      </span>
                    </div>
                  </div>
                </div>
              </a>

              {/* Post Link 1 */}
              <a
                href="https://www.instagram.com/p/C7_DeovSaIz/?igsh=Y245ZmwzeXNnbWo0"
                target="_blank"
                rel="noreferrer"
                className="group block border-b border-white/5 py-5 relative overflow-hidden"
              >
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="font-staatliches text-4xl text-white/10 group-hover:text-white transition-colors leading-none">
                      02
                    </span>
                    <div className="flex flex-col mt-1">
                      <span className="font-staatliches text-xl text-white/80 tracking-wide group-hover:text-white transition-colors leading-none">
                        Prof. Nirmal Kumar Roy
                      </span>
                      <span className="font-antonio text-zinc-500 text-xs tracking-widest uppercase mt-1">
                        Post
                      </span>
                    </div>
                  </div>
                </div>
              </a>

              {/* Post Link 2 */}
              <a
                href="https://www.instagram.com/humansofnitdgp/"
                target="_blank"
                rel="noreferrer"
                className="group block py-5 relative overflow-hidden"
              >
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="font-staatliches text-4xl text-white/10 group-hover:text-white transition-colors leading-none">
                      03
                    </span>
                    <div className="flex flex-col mt-1">
                      <span className="font-staatliches text-xl text-white/80 tracking-wide group-hover:text-white transition-colors leading-none">
                        Explore More Stories
                      </span>
                      <span className="font-antonio text-zinc-500 text-xs tracking-widest uppercase mt-1">
                        Instagram Archive
                      </span>
                    </div>
                  </div>
                </div>
              </a>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
