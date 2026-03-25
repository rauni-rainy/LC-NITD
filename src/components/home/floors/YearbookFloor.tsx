import { motion } from 'framer-motion';
import yearbookLogo from '../../../assets/home-page/yearbook.jpeg';

export function YearbookFloor({ isActive }: { isActive: boolean }) {
    return (
        <div className="w-full h-full relative bg-[#0a0a0c] flex items-center justify-center overflow-hidden">
            {/* Memory Streams Background */}
            <div className="absolute inset-0 z-0 opacity-20 overflow-hidden">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute bg-gradient-to-t from-yellow-500/0 via-yellow-200/40 to-yellow-500/0 w-px"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: '-10%',
                            height: `${30 + Math.random() * 50}%`,
                            opacity: 0.1 + Math.random() * 0.5
                        }}
                        initial={{ y: -1000 }}
                        animate={isActive ? { y: ['-100%', '200%'] } : {}}
                        transition={{ 
                            duration: 15 + Math.random() * 20, 
                            repeat: Infinity, 
                            ease: "linear",
                            delay: Math.random() * 10
                        }}
                    />
                ))}
            </div>

            {/* Yearbook Background Image */}
            <motion.div 
                className="absolute inset-0 z-0"
                initial={{ opacity: 0 }}
                animate={isActive ? { opacity: 0.8 } : { opacity: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
            >
                <img 
                    src={yearbookLogo} 
                    alt="Yearbook Background" 
                    className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-[#0a0a0c]/60" />
            </motion.div>

            <div className="container-main relative z-20 w-full flex flex-col items-center">
                <motion.div 
                    className="max-w-4xl mx-auto p-12 md:p-16 rounded shadow-[0_0_50px_rgba(252,211,77,0.05)] border border-white/5 bg-black/60 backdrop-blur-xl text-center"
                    initial={{ opacity: 0, scale: 0.95, rotateX: 10 }}
                    animate={isActive ? { opacity: 1, scale: 1, rotateX: 0 } : { opacity: 0, scale: 0.95, rotateX: 10 }}
                    transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
                >
                    <div className="w-16 h-[2px] bg-yellow-600 mb-8" />
                    <h2 className="text-4xl md:text-6xl font-merriweather font-light text-[#fcd34d] mb-8 tracking-wide">
                        The Yearbook
                    </h2>
                    
                    <p className="text-xl md:text-2xl font-spectral text-gray-300 leading-loose">
                        The Circle also publishes The Yearbook, presented to the batch passing out, is a condensation of the time spent in this place that has become an emotion. It is a memoir for every final year who has spent four years in this glorious institution.
                    </p>
                    <div className="mt-12 w-16 h-[2px] bg-yellow-600 ml-auto" />
                </motion.div>
            </div>
        </div>
    );
}
