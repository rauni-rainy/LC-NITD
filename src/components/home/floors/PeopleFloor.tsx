import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Users, Sparkles } from 'lucide-react';

export function PeopleFloor({ isActive }: { isActive: boolean }) {
    return (
        <div className="w-full h-full relative bg-dark-200 flex flex-col md:flex-row overflow-hidden">
            {/* Team Side */}
            <div className="flex-1 relative flex items-center justify-center p-8 group border-b md:border-b-0 md:border-r border-white/10 overflow-hidden">
                <motion.div 
                    className="absolute inset-0 bg-gradient-to-br from-primary-900/40 to-transparent z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" 
                />
                <motion.div 
                    className="relative z-10 text-center"
                    initial={{ opacity: 0, x: -30 }}
                    animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <Users className="w-12 h-12 text-blue-300 mx-auto mb-6 opacity-80 group-hover:scale-110 transition-transform" />
                    <h2 className="text-4xl md:text-5xl font-merriweather text-white mb-4">The Team</h2>
                    <p className="text-gray-300 font-spectral max-w-sm mx-auto mb-8">
                        The current minds shaping The Literary Circle, carrying the torch of creativity forward.
                    </p>
                    <Link to="/team" className="text-white border-b border-white hover:text-blue-300 hover:border-blue-300 pb-1 font-spectral transition-colors">
                        Meet the Members
                    </Link>
                </motion.div>
            </div>

            {/* Alumni Side */}
            <div className="flex-1 relative flex items-center justify-center p-8 group overflow-hidden">
                <motion.div 
                    className="absolute inset-0 bg-gradient-to-tl from-yellow-900/30 to-transparent z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" 
                />
                <motion.div 
                    className="relative z-10 text-center"
                    initial={{ opacity: 0, x: 30 }}
                    animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <Sparkles className="w-12 h-12 text-yellow-300 mx-auto mb-6 opacity-80 group-hover:scale-110 transition-transform" />
                    <h2 className="text-4xl md:text-5xl font-merriweather text-[#fcd34d] mb-4">Our Alumni</h2>
                    <p className="text-gray-300 font-spectral max-w-sm mx-auto mb-8">
                        The legacy of the Circle. Those who laid the foundation and continue to inspire us globally.
                    </p>
                    <Link to="/alumni" className="text-[#fcd34d] border-b border-[#fcd34d] hover:text-yellow-200 hover:border-yellow-200 pb-1 font-spectral transition-colors">
                        Discover the Legacy
                    </Link>
                </motion.div>
            </div>
            
            {/* Center Divider Detail */}
            <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-dark-100 rotate-45 border border-white/10 z-20 flex items-center justify-center">
                <div className="w-12 h-12 border border-white/5 rotate-0" />
            </div>
        </div>
    );
}
