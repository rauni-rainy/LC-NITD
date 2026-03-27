import { useState, useRef, useEffect } from 'react';
import type { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LobbyFloor,
    VerveFloor,
    NitmunFloor,
    HumansFloor,
    YearbookFloor,
    AuditionsFloor,
    DejaVuFloor,
    PeopleFloor,
    BlogFloor,
    TedxFloor,
    PromFloor,
    TechLegacyFloor
} from './floors';
import { Footer } from '../layout';

const FLOORS = [
    { id: 0, name: 'Lobby', component: LobbyFloor },
    { id: 1, name: 'Verve', component: VerveFloor },
    { id: 2, name: 'NITMUN', component: NitmunFloor },
    { id: 3, name: 'TEDx', component: TedxFloor },
    { id: 4, name: 'HON', component: HumansFloor },
    { id: 5, name: 'Yearbook', component: YearbookFloor },
    { id: 6, name: 'Prom', component: PromFloor },
    { id: 7, name: 'Membership', component: AuditionsFloor },
    { id: 8, name: 'Déjà Vu', component: DejaVuFloor },
    { id: 9, name: 'Blog', component: BlogFloor },
    { id: 10, name: 'Legacy', component: PeopleFloor },
    { id: 11, name: 'Origins', component: TechLegacyFloor },
];

export function ElevatorShaft() {
    const [currentFloor, setCurrentFloor] = useState(0);
    const [vh, setVh] = useState(0);

    useEffect(() => {
        const updateHeight = () => setVh(window.innerHeight);
        updateHeight();
        window.addEventListener('resize', updateHeight);
        return () => window.removeEventListener('resize', updateHeight);
    }, []);

    return (
        <div className="relative w-full overflow-hidden" style={{ height: vh ? `${vh}px` : '100dvh', background: '#1a1614' }}>

            {/* ── FLOOR LABEL — bottom left ── */}
            <motion.div
                key={currentFloor + '-label'}
                className="fixed left-5 bottom-5 z-[40] pointer-events-none"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
            >
                <div className="flex items-center gap-3">
                    <span className="font-antonio text-[10px] tracking-[0.45em] uppercase text-white/25">
                        {String(currentFloor + 1).padStart(2, '0')} / {String(FLOORS.length).padStart(2, '0')}
                    </span>
                    <div className="w-6 h-px bg-white/15" />
                    <span className="font-antonio text-[10px] tracking-[0.3em] uppercase text-white/35">
                        {FLOORS[currentFloor].name}
                    </span>
                </div>
            </motion.div>

            {/* ── NAV DOTS — right side ── */}
            <div className="fixed right-4 top-1/2 -translate-y-1/2 z-[40] flex flex-col gap-[10px] items-end">
                {FLOORS.map((f, i) => (
                    <button
                        key={f.id}
                        onClick={() => {
                            document.getElementById(`floor-${i}`)?.scrollIntoView();
                        }}
                        className="flex items-center gap-2 group"
                        title={f.name}
                    >
                        {/* Label — visible on active */}
                        <span
                            className="font-antonio text-[9px] uppercase tracking-widest hidden md:block transition-all duration-300"
                            style={{
                                color: currentFloor === i ? '#fcc201' : 'rgba(255,255,255,0.15)',
                                maxWidth: currentFloor === i ? 60 : 0,
                                overflow: 'hidden',
                                whiteSpace: 'nowrap',
                                opacity: currentFloor === i ? 1 : 0,
                            }}
                        >
                            {f.name}
                        </span>
                        {/* Pill */}
                        <div
                            style={{
                                width: currentFloor === i ? 22 : 6,
                                height: 6,
                                borderRadius: 3,
                                background: currentFloor === i ? '#fcc201' : 'rgba(255,255,255,0.18)',
                                transition: 'all 0.3s cubic-bezier(0.76, 0, 0.24, 1)',
                            }}
                        />
                    </button>
                ))}
            </div>

            {/* ── SCROLL BELOW PROMPT ── */}
            <AnimatePresence>
                {currentFloor < FLOORS.length - 1 && (
                    <motion.div
                        className="fixed bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-[40] flex flex-col items-center gap-1.5 md:gap-2 pointer-events-none"
                        initial={{ opacity: 0, y: -15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="font-antonio text-[9px] md:text-[10px] tracking-[0.4em] uppercase text-white/70 bg-black/40 px-3 md:px-4 py-1 md:py-1.5 rounded-full backdrop-blur-md border border-white/10 shadow-[0_4px_15px_rgba(0,0,0,0.5)]">
                            Scroll Below
                        </span>
                        <div className="w-[1px] h-8 md:h-12 bg-white/10 relative overflow-hidden">
                            <motion.div 
                                className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-transparent via-white to-transparent opacity-80"
                                animate={{ y: [-30, 60] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── SNAP SCROLL ── */}
            <div
                className="w-full overflow-y-auto overflow-x-hidden snap-y snap-mandatory hide-scrollbar"
                style={{ height: vh ? `${vh}px` : '100dvh' }}
                id="elevator-shaft"
            >
                {FLOORS.map((floor, index) => (
                    <FloorSection key={floor.id} index={index} setCurrentFloor={setCurrentFloor} vh={vh}>
                        <floor.component isActive={currentFloor === index} />
                    </FloorSection>
                ))}
                
                {/* ── FOOTER FLOOR ── */}
                <div className="w-full snap-start relative h-auto min-h-[50vh]">
                    <Footer />
                </div>
            </div>
        </div>
    );
}

interface FloorSectionProps {
    children: ReactNode;
    index: number;
    setCurrentFloor: (i: number) => void;
    vh: number;
}

function FloorSection({ children, index, setCurrentFloor, vh }: FloorSectionProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                setCurrentFloor(index);
            }
        }, { threshold: 0.5 });

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [index, setCurrentFloor]);

    return (
        <section
            id={`floor-${index}`}
            ref={ref}
            className="w-full snap-start snap-always relative overflow-hidden"
            style={{ height: vh ? `${vh}px` : '100dvh' }}
        >
            {children}
        </section>
    );
}
