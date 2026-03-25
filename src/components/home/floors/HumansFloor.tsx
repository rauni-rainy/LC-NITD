import { motion } from 'framer-motion';

export function HumansFloor({ isActive }: { isActive: boolean }) {
    return (
        <div className="w-full h-full relative bg-[#1c1c1c] flex items-center overflow-hidden">
            {/* Soft Ambient Glow */}
            <div className="absolute inset-0 z-0 opacity-40">
                <motion.div 
                    className="absolute top-[20%] right-[30%] w-[30rem] h-[30rem] bg-orange-900/40 rounded-full mix-blend-screen filter blur-[120px]"
                    animate={isActive ? { scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] } : {}}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div 
                    className="absolute bottom-[20%] left-[20%] w-[40rem] h-[40rem] bg-amber-900/30 rounded-full mix-blend-screen filter blur-[140px]"
                    animate={isActive ? { scale: [1, 1.1, 1], opacity: [0.2, 0.5, 0.2] } : {}}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                />
            </div>

            <div className="container-main relative z-10 w-full flex flex-col items-center">
                <motion.div 
                    className="text-center max-w-4xl px-4"
                    initial={{ opacity: 0, y: 40 }}
                    animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                >
                    <span className="text-orange-400 font-spectral tracking-[0.3em] uppercase text-sm mb-4 block">Initiative</span>
                    <h2 className="text-5xl md:text-7xl font-merriweather font-bold text-white mb-8 drop-shadow-md">
                        Humans of NIT Durgapur
                    </h2>
                    
                    <div className="relative">
                        {/* Decorative Quote Marks */}
                        <span className="absolute -top-10 -left-10 text-8xl font-merriweather text-white/5 font-black select-none">"</span>
                        <span className="absolute -bottom-16 -right-6 text-8xl font-merriweather text-white/5 font-black select-none">"</span>
                        
                        <p className="text-xl md:text-3xl font-spectral text-gray-300 leading-relaxed italic relative z-10">
                            Our relatively newer initiative, Humans of NIT Durgapur, captures the untold stories, legends, and experiences of individuals, showing our readers how ordinary people can be unique, inspirational and relatable.
                        </p>
                    </div>

                </motion.div>
            </div>
        </div>
    );
}
