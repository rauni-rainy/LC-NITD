import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import nitmunLogo from '../../../assets/home-page/nitmun-logog.jpeg';

export function NitmunFloor({ isActive }: { isActive: boolean }) {
    return (
        <div className="w-full h-full relative bg-[#040e1f] flex items-center justify-end overflow-hidden">
            {/* Structural Grid Background */}
            <div className="absolute inset-0 z-0 opacity-20"
                 style={{ backgroundImage: 'linear-gradient(rgba(14,165,233,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,0.3) 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
            />

            {/* Mobile Background Poster */}
            <motion.div 
                className="absolute inset-0 z-0 md:hidden"
                initial={{ opacity: 0 }}
                animate={isActive ? { opacity: 0.15 } : { opacity: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
            >
                <img 
                    src={nitmunLogo} 
                    alt="NITMUN Mobile Background" 
                    className="w-full h-full object-cover object-center grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040e1f] via-[#040e1f]/70 to-[#040e1f]" />
            </motion.div>

            <div className="container-main relative z-10 w-full flex flex-col md:flex-row-reverse items-center justify-between gap-12">
                <motion.div 
                    className="flex-1 md:pl-12 text-right"
                    initial={{ opacity: 0, x: 50 }}
                    animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h2 className="text-6xl md:text-8xl font-merriweather font-bold text-white mb-6">
                        NITMUN
                    </h2>
                    <p className="text-xl font-spectral text-gray-300 leading-relaxed mb-8 max-w-lg ml-auto">
                        National Institute of Technology Model United Nations. Diplomacy, debate, and resolving global crises through constructive dialogue.
                    </p>
                    <Link to="/nitmunxiv" className="inline-flex items-center gap-3 px-8 py-3 outline outline-1 outline-primary-500 text-primary-400 hover:bg-primary-500 hover:text-white font-medium rounded transition-all group">
                        <ArrowRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform rotate-180" />
                        Join the Assembly
                    </Link>
                </motion.div>

                <motion.div 
                    className="flex-1 relative hidden md:flex items-center justify-start overflow-hidden"
                    initial={{ opacity: 0, x: 50, rotateY: 15 }}
                    animate={isActive ? { opacity: 1, x: 0, rotateY: 0 } : { opacity: 0, x: 50, rotateY: 15 }}
                    transition={{ duration: 1.2, delay: 0.4 }}
                    style={{ perspective: '1000px' }}
                >
                    <div className="relative z-10 p-2 border border-[#0ea5e9]/30 bg-[#0ea5e9]/5 backdrop-blur-sm mr-8">
                        <img 
                            src={nitmunLogo} 
                            alt="NITMUN Logo" 
                            className="w-full max-w-[280px] h-auto object-cover grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                        />
                    </div>
                    {/* Decorative Lines */}
                    <div className="h-48 w-px bg-primary-800 mr-4" />
                    <div className="h-32 w-px bg-primary-900" />
                </motion.div>
            </div>
        </div>
    );
}
