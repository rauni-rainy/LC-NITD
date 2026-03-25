import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export function AuditionsFloor({ isActive }: { isActive: boolean }) {
    return (
        <div className="w-full h-full relative bg-black flex items-center justify-center overflow-hidden">
            {/* Spotlight Effect */}
            <motion.div
                className="absolute inset-0 z-0 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={isActive ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 1.5 }}
                style={{
                    background: 'radial-gradient(circle at center, rgba(14,165,233,0.15) 0%, transparent 40%)'
                }}
            />

            <motion.div
                className="relative z-10 text-center px-4 max-w-3xl"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <h2 className="text-5xl md:text-7xl font-spectral font-light italic text-white mb-8">
                    Step into the Spotlight
                </h2>
                <p className="text-xl md:text-2xl font-spectral text-gray-300 mb-12">
                    Our annual membership drive is the gateway. We're always looking for voices that inspire, challenge, and resonate.
                </p>
                <Link to="/auditions" className="inline-block px-10 py-4 bg-transparent border-2 border-white text-white font-spectral text-lg uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300">
                    Join The Circle
                </Link>
            </motion.div>
        </div>
    );
}
