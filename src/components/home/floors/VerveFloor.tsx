import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import verveLogo from '../../../assets/home-page/verve-logog.jpeg';

export function VerveFloor({ isActive }: { isActive: boolean }) {
    return (
        <div className="w-full h-full relative bg-zinc-950 flex items-center overflow-hidden">
            {/* Verve Ink Splash Background */}
            <motion.div 
                className="absolute inset-0 z-0"
                initial={{ scale: 1.2, opacity: 0 }}
                animate={isActive ? { scale: 1, opacity: 0.4 } : { scale: 1.2, opacity: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                style={{
                    backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(255,255,255,0.1) 0%, transparent 60%)'
                }}
            />

            {/* Mobile Background Poster */}
            <motion.div 
                className="absolute inset-0 z-0 md:hidden"
                initial={{ opacity: 0 }}
                animate={isActive ? { opacity: 0.15 } : { opacity: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
            >
                <img 
                    src={verveLogo} 
                    alt="Verve Mobile Background" 
                    className="w-full h-full object-cover object-center grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-zinc-950" />
            </motion.div>

            <div className="container-main relative z-10 w-full flex flex-col md:flex-row items-center justify-between gap-12">
                <motion.div 
                    className="flex-1 md:pr-12"
                    initial={{ opacity: 0, x: -50 }}
                    animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h2 className="text-6xl md:text-8xl font-black font-antonio tracking-tighter text-white mb-6 uppercase">
                        Verve
                    </h2>
                    <p className="text-xl font-spectral text-gray-300 leading-relaxed mb-8 max-w-lg">
                        East India's largest youth cum literary festival. A convergence of art, literature, and unbounded creative energy.
                    </p>
                    <Link to="/verve" className="inline-flex items-center gap-3 px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors group">
                        Enter the Fest
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>

                <motion.div 
                    className="flex-1 relative aspect-[4/5] max-w-sm hidden md:block border border-white/20 p-2 bg-white/5 backdrop-blur-sm"
                    initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                    animate={isActive ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.9, rotate: -5 }}
                    transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
                >
                    <div className="w-full h-full relative overflow-hidden group">
                        <img 
                            src={verveLogo} 
                            alt="Verve Poster" 
                            className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                        />
                        {/* Brutalist crop marks */}
                        <div className="absolute top-0 left-0 w-4 h-px bg-white/60" />
                        <div className="absolute top-0 left-0 w-px h-4 bg-white/60" />
                        <div className="absolute bottom-0 right-0 w-4 h-px bg-white/60" />
                        <div className="absolute bottom-0 right-0 w-px h-4 bg-white/60" />
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
