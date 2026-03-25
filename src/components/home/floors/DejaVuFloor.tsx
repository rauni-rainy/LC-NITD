import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export function DejaVuFloor({ isActive }: { isActive: boolean }) {
    return (
        <div className="w-full h-full relative bg-[#1a0f0a] flex items-center justify-center overflow-hidden">
            {/* Cinematic Sepia/Blur Overlay */}
            <motion.div
                className="absolute inset-0 z-0 bg-[url('/images/backgrounds/dejavu-bg.webp')] bg-cover bg-center"
                initial={{ filter: 'blur(10px)', opacity: 0.3 }}
                animate={isActive ? { filter: 'blur(0px)', opacity: 0.4 } : { filter: 'blur(10px)', opacity: 0.3 }}
                transition={{ duration: 2, ease: "easeOut" }}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f0a] via-transparent to-[#1a0f0a] z-10" />

            <motion.div
                className="relative z-20 text-center px-4 max-w-4xl"
                initial={{ opacity: 0, y: 30 }}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 1, delay: 0.3 }}
            >
                <h2 className="text-6xl md:text-8xl font-cormorant text-[#eed5b0] mb-6 drop-shadow-lg">
                    Déjà Vu
                </h2>
                <p className="text-xl font-spectral text-[#d4bca3] mb-10 leading-relaxed max-w-2xl mx-auto">
                    The annual magazine of NIT Durgapur. Started by the Circle in 2004, it is a condensation of memories, capturing the essence of the golden years spent inside these walls. The last issue came out in 2018 and was succeeded in a digital form by Darkest White. Explore the archives to check out the past issues containing the musings of those batches.
                </p>
                <Link to="/dejavu" className="inline-block px-8 py-3 bg-[#eed5b0]/10 border border-[#eed5b0] text-[#eed5b0] font-spectral hover:bg-[#eed5b0] hover:text-[#1a0f0a] transition-all duration-300 rounded shadow-[0_0_15px_rgba(238,213,176,0.1)]">
                    Explore the Archive
                </Link>
            </motion.div>
        </div>
    );
}
