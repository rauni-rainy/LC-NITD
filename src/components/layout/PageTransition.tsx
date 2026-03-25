import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface PageTransitionProps {
    children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
    return (
        <div className="relative min-h-screen">
            {/* Left Door */}
            <motion.div
                className="fixed top-0 left-0 w-1/2 h-full bg-neutral-900 border-r border-neutral-700/50 z-[9999] pointer-events-none"
                initial={{ x: '0%' }}
                animate={{ x: '-100%' }}
                exit={{ x: '0%' }}
                transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            >
                {/* Decorative Elevator details */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-32 bg-neutral-800 rounded-l shadow-[inset_-2px_0_5px_rgba(0,0,0,0.5)]" />
            </motion.div>

            {/* Right Door */}
            <motion.div
                className="fixed top-0 right-0 w-1/2 h-full bg-neutral-900 border-l border-neutral-700/50 z-[9999] pointer-events-none"
                initial={{ x: '0%' }}
                animate={{ x: '100%' }}
                exit={{ x: '0%' }}
                transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            >
                {/* Decorative Elevator details */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-32 bg-neutral-800 rounded-r shadow-[inset_2px_0_5px_rgba(0,0,0,0.5)]" />
            </motion.div>

            {/* Page Content */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                {children}
            </motion.div>
        </div>
    );
}
