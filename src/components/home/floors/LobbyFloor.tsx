import { motion } from 'framer-motion';
import { PenTool, Feather, BookOpen } from 'lucide-react';

interface FloorProps {
    isActive: boolean;
}

export function LobbyFloor({ isActive }: FloorProps) {
    return (
        <div className="w-full h-full relative bg-dark-100 flex flex-col justify-center overflow-hidden">
            {/* Ambient Background Grid pattern */}
            <div className="absolute inset-0 z-0 opacity-20"
                 style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }} 
            />

            {/* Literary 3D Floating Elements */}
            <div className="absolute inset-0 z-10 pointer-events-none">
                {/* Giant Fountain Pen */}
                <motion.div
                    className="absolute top-[10%] left-[5%] text-white/10"
                    animate={{ y: [0, -40, 0], rotateZ: [-15, -5, -15], rotateY: [0, 20, 0] }}
                    transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                    style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
                >
                    <PenTool size={300} strokeWidth={0.5} />
                </motion.div>

                {/* Floating Feather */}
                <motion.div
                    className="absolute bottom-[20%] right-[10%] text-white/5"
                    animate={{ y: [0, 50, 0], rotateZ: [10, 25, 10], x: [0, -30, 0] }}
                    transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
                >
                    <Feather size={400} strokeWidth={0.5} />
                </motion.div>

                {/* Open Book Wireframe */}
                <motion.div
                    className="absolute bottom-[5%] left-[20%] text-[#0ea5e9]/10"
                    animate={{ y: [0, 20, 0], rotateX: [20, 40, 20], rotateZ: [-10, 10, -10] }}
                    transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
                    style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
                >
                    <BookOpen size={250} strokeWidth={0.5} />
                </motion.div>

                {/* Giant Quotes */}
                <motion.div
                    className="absolute top-[30%] right-[25%] text-[#fcd34d] font-merriweather font-black text-[20rem] opacity-5 leading-none select-none"
                    animate={{ y: [0, 30, 0], rotate: [0, 10, 0] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                >
                    "
                </motion.div>
                
                <motion.div
                    className="absolute top-[50%] left-[10%] text-[#fcd34d] font-merriweather font-black text-[25rem] opacity-5 leading-none select-none hover:rotate-180 transition-all duration-[3000ms]"
                    animate={{ y: [0, -20, 0], scale: [1, 1.05, 1] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                >
                    "
                </motion.div>
            </div>

            {/* Brutalist 3D Elements */}
            <div className="absolute inset-0 z-15 pointer-events-none overflow-hidden mix-blend-difference">
                {/* Asterisk */}
                <motion.div 
                    className="absolute top-[20%] left-[30%] text-[#f0f0f0] font-black text-[12rem] md:text-[20rem] leading-none select-none opacity-20 filter drop-shadow-[10px_10px_0_#e94560]"
                    animate={{ rotateZ: 360, scale: [1, 1.1, 1] }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                >
                    *
                </motion.div>
                
                {/* Wireframe Cylinder representation (CSS 3D) */}
                <motion.div 
                    className="absolute bottom-[25%] left-[5%] w-32 h-64 border-[3px] border-primary-500 rounded-full opacity-40 select-none hidden md:block"
                    animate={{ rotateX: 360, rotateY: 180, x: [0, 40, 0] }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
                />

                {/* Raw Typography Block */}
                <motion.div
                    className="absolute top-[15%] right-[20%] border-4 border-[#e0f2fe] bg-transparent text-[#e0f2fe] p-4 text-4xl md:text-6xl font-antonio font-black uppercase tracking-tighter opacity-30 select-none"
                    animate={{ y: [0, -30, 0], rotateZ: [-5, 5, -5] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                >
                    [ CREATE ]
                </motion.div>
                
                {/* Overlapping Outline Cube */}
                <motion.div
                    className="absolute bottom-[10%] right-[30%] w-48 h-48 border-4 border-[#fcd34d] opacity-20 hidden md:block"
                    animate={{ rotateZ: 360, rotateX: 360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                />
            </div>

            {/* Glassmorphic Central Plate */}
            <motion.div 
                className="relative z-20 flex flex-col items-center justify-center text-center px-4"
                initial={{ opacity: 0, filter: 'blur(20px)', y: 30 }}
                animate={isActive ? { opacity: 1, filter: 'blur(0px)', y: 0 } : { opacity: 0, filter: 'blur(20px)', y: 30 }}
                transition={{ duration: 1.2, delay: 0.3 }}
            >
                <div className="bg-black/40 backdrop-blur-xl border border-white/10 p-10 md:p-16 rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.6)] max-w-5xl w-full mx-4 pointer-events-none">
                    <h1 className="text-5xl md:text-8xl font-merriweather font-bold text-white mb-6 drop-shadow-lg tracking-tight">
                        The Literary Circle
                    </h1>
                    <p className="text-xl md:text-3xl font-spectral text-gray-300 max-w-3xl mx-auto leading-relaxed italic">
                        "Encouraging creativity, free thought, and the exchange of extraordinary ideas."
                    </p>
                    <div className="mt-10 flex flex-wrap justify-center gap-4">
                        <div className="px-6 py-2 border border-white/20 rounded-full text-white/80 font-spectral text-xs md:text-sm tracking-widest uppercase bg-white/5 backdrop-blur-sm">
                            NIT Durgapur
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div 
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center opacity-80"
                initial={{ opacity: 0 }}
                animate={isActive ? { opacity: 0.8 } : { opacity: 0 }}
                transition={{ delay: 1.5, duration: 1 }}
            >
                <span className="text-xs uppercase tracking-widest text-[#0ea5e9] font-bold mb-4 font-spectral animate-pulse">
                    Scroll to Descend
                </span>
                <motion.div 
                    className="w-0.5 h-16 bg-gradient-to-b from-[#0ea5e9] to-transparent rounded-full"
                    animate={{ y: [0, 15, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
            </motion.div>

            {/* Ambient Lighting Background */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <motion.div 
                    className="absolute top-[10%] left-[20%] w-[30rem] h-[30rem] bg-primary-900/30 rounded-full filter blur-[100px] mix-blend-screen"
                    animate={{ x: [0, 50, 0], y: [0, -50, 0] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div 
                    className="absolute bottom-[20%] right-[10%] w-[40rem] h-[40rem] bg-blue-900/20 rounded-full filter blur-[120px] mix-blend-screen"
                    animate={{ x: [0, -50, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>
        </div>
    );
}
