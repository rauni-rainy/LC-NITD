import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { PDFViewerModal } from '../../yearbook/PDFViewerModal';

const EDITIONS = [
  {
    id: 'yb-2025',
    title: 'Yearbook 2025',
    year: '2025',
    pdfUrl: '/pdfs/yearbook/YEARBOOK_2025.pdf',
    coverImage: '/images/yearbook/yearbook_2025.webp',
  },
  {
    id: 'yb-2023',
    title: 'Yearbook 2023',
    year: '2023',
    pdfUrl: '/pdfs/yearbook/Yearbook_2023.pdf',
    coverImage: '/images/yearbook/yearbook_2023.webp',
  },
  {
    id: 'yb-2022',
    title: 'Yearbook 2022',
    year: '2022',
    pdfUrl: '/pdfs/yearbook/Yearbook_2022.pdf',
    coverImage: '/images/yearbook/yearbook_2022.webp',
  },
  {
    id: 'yb-2020',
    title: 'Yearbook 2020',
    year: '2020',
    pdfUrl: '/pdfs/yearbook/Yearbook_2020.pdf',
    coverImage: '/images/yearbook/yearbook_2020.webp',
  }
];

export function YearbookFloor({ isActive }: { isActive: boolean }) {
  const { user, loginWithGoogle } = useAuth();
  const [selectedBook, setSelectedBook] = useState<typeof EDITIONS[0] | null>(null);
  const [isMobileModalOpen, setIsMobileModalOpen] = useState(false);
  const [showBotIntruderAlert, setShowBotIntruderAlert] = useState(false);

  const handleBookClick = (book: typeof EDITIONS[0]) => {
    if (!user) {
      setShowBotIntruderAlert(true);
      return;
    }
    setSelectedBook(book);
  };

  return (
    <div className="w-full h-full relative overflow-hidden flex flex-col justify-center bg-[#070707] pt-28 pb-16 lg:pt-40 lg:pb-20">
      
      {/* ========================================
          MOBILE/TABLET LAYOUT
          ======================================== */}
      <div className="flex lg:hidden w-full h-full relative">
        <div className="relative z-10 w-full h-full flex flex-col justify-center px-6 md:px-12 py-16">
           <motion.div 
             className="font-antonio text-[#c9a840] uppercase tracking-[0.4em] text-xs md:text-sm mb-6 flex items-center gap-4"
             initial={{ opacity: 0, x: -30 }}
             animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
             transition={{ duration: 0.8, delay: 0.2 }}
           >
             <div className="w-8 h-[1px] bg-[#c9a840]" />
             The Final Chapter
           </motion.div>
           <motion.h2 
             className="font-staatliches text-7xl md:text-8xl text-white leading-[0.85] tracking-tight"
             initial={{ opacity: 0, y: 30 }}
             animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
             transition={{ duration: 0.8, delay: 0.3 }}
           >
             YEAR<br/>BOOK.
           </motion.h2>
           <motion.div 
             className="mt-6 mb-6 font-staatliches text-3xl md:text-4xl text-zinc-300 leading-[1.1] tracking-wider"
             initial={{ opacity: 0 }}
             animate={isActive ? { opacity: 1 } : { opacity: 0 }}
             transition={{ duration: 0.8, delay: 0.4 }}
           >
             YOU MAKE THE MEMORIES,<br/>
             <span className="text-[#c9a840]">WE MAKE THE MEMOIRS.</span>
           </motion.div>
           <motion.p 
             className="font-sans text-zinc-300 max-w-lg text-sm md:text-base leading-relaxed"
             initial={{ opacity: 0 }}
             animate={isActive ? { opacity: 1 } : { opacity: 0 }}
             transition={{ duration: 0.8, delay: 0.5 }}
           >
             First published in <span className="text-white font-bold">2008</span>, the Yearbook is a condensation of four years into ink and paper. Presented to every final-year student as a physical vault—every hostel memory, every late-night session, and every quiet struggle, preserved permanently.
           </motion.p>
           
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
             transition={{ duration: 0.8, delay: 0.6 }}
           >
             <button
               onClick={() => setIsMobileModalOpen(true)}
               className="mt-8 group inline-flex items-center justify-between gap-4 bg-transparent border-[2px] border-[#c9a840]/30 hover:border-[#c9a840] px-6 py-3 transition-colors duration-300 w-fit"
             >
               <span className="font-staatliches text-[#c9a840]/80 group-hover:text-[#c9a840] text-xl tracking-widest uppercase transition-colors">
                 Featured Editions
               </span>
               <svg className="w-5 h-5 text-[#c9a840]/50 group-hover:text-[#c9a840] transition-colors group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
               </svg>
             </button>
           </motion.div>
        </div>
      </div>

      {/* ========================================
          DESKTOP LAYOUT (SPLIT TEXT AND LIST)
          ======================================== */}
      <div className="hidden lg:flex relative z-10 w-full max-w-[1500px] mx-auto h-full flex-row items-center justify-between px-24 py-0">
        
        {/* Left Side: Typography */}
        <div className="w-[45%] flex flex-col justify-center h-auto z-20 mt-0">
           <motion.div 
             className="font-antonio text-[#c9a840] uppercase tracking-[0.4em] text-sm mb-6 flex items-center gap-4"
             initial={{ opacity: 0, x: -30 }}
             animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
             transition={{ duration: 0.8, delay: 0.2 }}
           >
             <div className="w-8 h-[1px] bg-[#c9a840]" />
             The Final Chapter
           </motion.div>
           <motion.h2 
             className="font-staatliches text-[10rem] text-white leading-[0.85] tracking-tight"
             initial={{ opacity: 0, y: 30 }}
             animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
             transition={{ duration: 0.8, delay: 0.3 }}
           >
             YEAR<br/>BOOK.
           </motion.h2>
           <motion.div 
             className="mt-6 mb-6 font-staatliches text-5xl text-zinc-600 leading-[1.1] tracking-wider"
             initial={{ opacity: 0 }}
             animate={isActive ? { opacity: 1 } : { opacity: 0 }}
             transition={{ duration: 0.8, delay: 0.4 }}
           >
             YOU MAKE THE MEMORIES,<br/>
             <span className="text-[#c9a840]">WE MAKE THE MEMOIRS.</span>
           </motion.div>
           <motion.p 
             className="font-sans text-zinc-400 max-w-lg text-base leading-relaxed"
             initial={{ opacity: 0 }}
             animate={isActive ? { opacity: 1 } : { opacity: 0 }}
             transition={{ duration: 0.8, delay: 0.5 }}
           >
             First published in <span className="text-white font-bold">2008</span>, the Yearbook is a condensation of four years into ink and paper. Presented to every final-year student as a physical vault—every hostel memory, every late-night session, and every quiet struggle, preserved permanently.
           </motion.p>
        </div>

        {/* Right Side: Editorial Archive List */}
        <div className="w-[50%] flex flex-col justify-center lg:pl-12 relative z-20">
          <div className="mb-6 font-antonio text-[#c9a840]/60 text-sm tracking-[0.3em] uppercase border-b border-[#c9a840]/20 pb-2">
            Featured Editions
          </div>

          {EDITIONS.map((edition, idx) => (
            <motion.button
              key={edition.id}
              onClick={() => handleBookClick(edition)}
              className="group block w-full text-left border-b border-white/5 py-6 md:py-8 relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.3 + (idx * 0.1) }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#c9a840]/5 to-transparent -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out z-0" />
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <span className="font-staatliches text-5xl md:text-7xl text-white/5 group-hover:text-[#c9a840] transition-colors leading-none w-16 text-right">
                    0{idx + 1}
                  </span>
                  <div className="w-12 h-16 md:w-16 md:h-24 bg-[#111] shrink-0 border border-white/10 overflow-hidden relative group-hover:border-[#c9a840]/50 transition-colors">
                    {/* Fallback pattern until real images are provided */}
                    <img src={edition.coverImage} className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-500 grayscale group-hover:grayscale-0" alt={`Cover of ${edition.title}`} onError={(e) => { e.currentTarget.style.display='none' }} />
                  </div>
                  <div className="flex flex-col mt-2">
                    <span className="font-staatliches text-2xl md:text-4xl text-white/80 tracking-wide group-hover:text-white transition-colors leading-none">
                      {edition.title}
                    </span>
                    <span className="font-antonio text-[#c9a840]/60 text-xs md:text-sm tracking-widest uppercase mt-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c9a840] opacity-0 group-hover:opacity-100 transition-opacity" />
                      Class of {edition.year}
                    </span>
                  </div>
                </div>
                <svg className="w-8 h-8 text-white/10 group-hover:text-[#c9a840] group-hover:-rotate-45 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* ========================================
          MOBILE EDITIONS MODAL
          ======================================== */}
      <AnimatePresence>
        {isMobileModalOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/90 backdrop-blur-md p-4 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileModalOpen(false)}
          >
            <motion.div
              className="bg-[#070707] border border-[#c9a840]/30 w-full max-w-md p-6 pb-8 relative flex flex-col max-h-[85vh] overflow-y-auto"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6 border-b border-[#c9a840]/20 pb-2">
                <div className="font-antonio text-[#c9a840]/60 text-sm tracking-[0.3em] uppercase">
                  Featured Editions
                </div>
                <button
                  onClick={() => setIsMobileModalOpen(false)}
                  className="text-zinc-500 hover:text-white transition-colors"
                  aria-label="Close modal"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {EDITIONS.map((edition, idx) => (
                <button
                  key={edition.id}
                  onClick={() => {
                    handleBookClick(edition);
                  }}
                  className="group block w-full text-left border-b border-white/5 py-5 relative overflow-hidden"
                >
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="font-staatliches text-4xl text-white/5 group-hover:text-[#c9a840] transition-colors leading-none w-10 text-right">
                        0{idx + 1}
                      </span>
                      <div className="w-10 h-14 bg-[#111] shrink-0 border border-white/10 overflow-hidden relative">
                         <img src={edition.coverImage} className="w-full h-full object-cover grayscale" alt="cover" onError={(e) => { e.currentTarget.style.display='none' }} />
                      </div>
                      <div className="flex flex-col mt-1">
                        <span className="font-staatliches text-xl text-white/80 tracking-wide group-hover:text-white transition-colors leading-none">
                          {edition.title}
                        </span>
                        <span className="font-antonio text-[#c9a840]/60 text-xs tracking-widest uppercase mt-1">
                          Class of {edition.year}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PDF Viewer strictly controlled by selectedBook */}
      <PDFViewerModal 
        isOpen={!!selectedBook} 
        onClose={() => setSelectedBook(null)}
        pdfUrl={selectedBook?.pdfUrl || ''}
        title={selectedBook?.title || ''}
      />

      {/* Bot Intruder Alert Modal */}
      <AnimatePresence>
        {showBotIntruderAlert && (
          <div 
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md cursor-pointer"
            onClick={() => setShowBotIntruderAlert(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 30 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative w-full max-w-md bg-black border-[6px] border-[#c9a840] shadow-[10px_10px_0_#974B60] overflow-hidden p-2 cursor-default"
              onClick={e => e.stopPropagation()}
            >
              <div className="border-[3px] border-dashed border-[#c9a840] p-8 text-center relative h-full">
                <button 
                  type="button"
                  onClick={() => setShowBotIntruderAlert(false)}
                  className="absolute top-4 right-4 p-2 bg-black text-[#c9a840] hover:text-black hover:bg-[#c9a840] border-2 border-[#c9a840] transition-colors duration-200 z-50 cursor-pointer"
                  aria-label="Close"
                >
                  <span className="stroke-[3] font-bold">X</span>
                </button>

                <div className="text-7xl mb-6 filter drop-shadow-[4px_4px_0_#c9a840]">⚠️</div>
                <h2 className="text-4xl md:text-5xl font-staatliches uppercase tracking-wide text-[#c9a840] mb-4">Unauthorised Access</h2>

                <div className="bg-[#c9a840]/10 p-4 border-l-[4px] border-[#c9a840] mb-6 inline-block text-left">
                  <p className="text-zinc-200 font-mono font-bold leading-relaxed mb-2 text-sm">
                    {">"} ERROR: Unauthorized Access Detected.
                  </p>
                  <p className="text-white font-mono text-xs">
                    Yearbook is accessible only to NIT Durgapur students.
                  </p>
                </div>

                <p className="text-gray-400 font-antonio text-lg tracking-wide uppercase">
                  If you are one, please
                  <strong className="text-white border-b-2 border-[#c9a840] ml-2">sign in</strong> with your NIT Durgapur email ID.
                </p>

                <button
                  onClick={async () => {
                    // Try to log them in directly
                    const result = await loginWithGoogle();
                    if (result.success) {
                        setShowBotIntruderAlert(false);
                    }
                  }}
                  className="mt-8 px-8 py-3 bg-[#c9a840] text-black font-staatliches text-2xl uppercase tracking-widest border-[4px] border-black shadow-[4px_4px_0_#bb943a] hover:bg-white hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:translate-y-2 active:translate-x-2 transition-all w-full"
                >
                  Proceed to Login
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
