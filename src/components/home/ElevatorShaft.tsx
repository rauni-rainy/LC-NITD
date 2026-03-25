import { useState, useRef, useEffect } from 'react';
import type { ReactNode } from 'react';
import {
    LobbyFloor,
    VerveFloor,
    NitmunFloor,
    HumansFloor,
    YearbookFloor,
    AuditionsFloor,
    DejaVuFloor,
    PeopleFloor,
    BlogFloor
} from './floors';

const FLOORS = [
    { id: 0, name: 'Lobby', component: LobbyFloor },
    { id: 1, name: 'Verve', component: VerveFloor },
    { id: 2, name: 'NITMUN', component: NitmunFloor },
    { id: 3, name: 'Humans', component: HumansFloor },
    { id: 4, name: 'Yearbook', component: YearbookFloor },
    { id: 5, name: 'Membership Drive', component: AuditionsFloor },
    { id: 6, name: 'Déjà Vu', component: DejaVuFloor },
    { id: 7, name: 'Legacy', component: PeopleFloor },
    { id: 8, name: 'Blog', component: BlogFloor },
];

export function ElevatorShaft() {
    const [currentFloor, setCurrentFloor] = useState(0);

    return (
        <div className="relative h-[100dvh] w-full bg-black overflow-hidden">
            {/* Progress Indicator */}
            <div className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-[40] flex flex-col gap-6 items-center mix-blend-difference">
                <div className="flex flex-col gap-2">
                    {FLOORS.map((f, i) => (
                        <button
                            key={f.id}
                            onClick={() => {
                                document.getElementById(`floor-${i}`)?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="w-1.5 flex justify-center hover:scale-150 transition-transform"
                        >
                            <div className={`rounded-full transition-all duration-300 ${currentFloor === i ? 'h-8 w-1.5 bg-white' : 'h-1.5 w-1.5 bg-white/30'}`} />
                        </button>
                    ))}
                </div>
                <span className="text-white/80 font-antonio text-xs uppercase tracking-widest" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                    {FLOORS[currentFloor].name} — {currentFloor + 1}/{FLOORS.length}
                </span>
            </div>

            {/* Snap Scroll Container */}
            <div
                className="h-[100dvh] w-full overflow-y-auto overflow-x-hidden snap-y snap-mandatory scroll-smooth hide-scrollbar"
                id="elevator-shaft"
            >
                {FLOORS.map((floor, index) => (
                    <FloorSection key={floor.id} index={index} setCurrentFloor={setCurrentFloor}>
                        <floor.component isActive={currentFloor === index} />
                    </FloorSection>
                ))}
            </div>
        </div>
    );
}

interface FloorSectionProps {
    children: ReactNode;
    index: number;
    setCurrentFloor: (i: number) => void;
}

function FloorSection({ children, index, setCurrentFloor }: FloorSectionProps) {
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
            className="h-[100dvh] w-full snap-start snap-always relative overflow-hidden flex justify-center items-center"
        >
            {children}
        </section>
    );
}
