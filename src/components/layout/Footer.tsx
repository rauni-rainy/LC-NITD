import { useState, useEffect } from 'react';
import { Facebook, Instagram, Youtube, Mail, MapPin } from 'lucide-react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { siteConfig } from '../../data/siteConfig';
import { useAuth } from '../../context';
import { EditableText } from '../common';

interface FooterContent {
    aboutHeading: string;
    aboutText: string;
    findUsLabel: string;
    headquartersHeading: string;
    address: string;
    email: string;
    copyrightText: string;
    lastUpdatedBy?: string;
    lastUpdatedAt?: Date;
}

const defaultContent: FooterContent = {
    aboutHeading: "About",
    aboutText: "Here at the Literary Circle, we like thinking out of the box and aiming sky high. Want to get to know more about us? Find us here:",
    findUsLabel: "Find us at:",
    headquartersHeading: "Our Headquarters",
    address: siteConfig.contact.address,
    email: siteConfig.contact.email,
    copyrightText: "© All rights reserved. Designed and Developed By The Literary Circle",
};

export function Footer() {
    const { user } = useAuth();
    const [content, setContent] = useState<FooterContent>(defaultContent);
    const [isLoading, setIsLoading] = useState(true);

    const canEdit = user !== null && user.admin === true;

    useEffect(() => {
        fetchFooterContent();
    }, []);

    const fetchFooterContent = async () => {
        try {
            const docRef = doc(db, 'SiteContent', 'footer');
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                const data = docSnap.data() as FooterContent;
                setContent({
                    aboutHeading: data.aboutHeading || defaultContent.aboutHeading,
                    aboutText: data.aboutText || defaultContent.aboutText,
                    findUsLabel: data.findUsLabel || defaultContent.findUsLabel,
                    headquartersHeading: data.headquartersHeading || defaultContent.headquartersHeading,
                    address: data.address || defaultContent.address,
                    email: data.email || defaultContent.email,
                    copyrightText: data.copyrightText || defaultContent.copyrightText,
                    lastUpdatedBy: data.lastUpdatedBy,
                });
            }
        } catch (error) {
            console.error('Error fetching footer content:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSave = async (field: keyof FooterContent, newValue: string) => {
        const editorName = user?.name || user?.userId || 'unknown';
        const newContent = {
            ...content,
            [field]: newValue,
            lastUpdatedBy: editorName,
            lastUpdatedAt: new Date(),
        };

        const docRef = doc(db, 'SiteContent', 'footer');
        await setDoc(docRef, newContent);

        setContent(newContent);
    };

    return (
        <footer id="contact" className="relative z-[100] block w-full bg-[#050505] text-white border-t-[4px] md:border-t-[8px] border-white/10 overflow-hidden">
            {/* Continuous Marquee Top */}
            <div className="w-full border-b-[4px] md:border-b-[8px] border-white/10 overflow-hidden bg-verve-gold py-3 md:py-5 flex interactive">
                <div className="whitespace-nowrap font-heading text-3xl md:text-5xl uppercase tracking-widest animate-marquee text-black">
                    {Array(15).fill('STAY CONNECTED • THE LITERARY CIRCLE ').join(' • ')}
                </div>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 w-full max-w-[1800px] mx-auto min-h-[50vh]">

                {/* Left Col - About (Span 7) */}
                <div className="lg:col-span-7 border-b-[4px] lg:border-b-0 border-white/10 lg:border-r-[4px] p-8 md:p-16 lg:p-24 flex flex-col justify-center relative group">
                    {/* Noise texture for brutalist feel */}
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] pointer-events-none mix-blend-overlay" />

                    {isLoading ? (
                        <div className="h-16 md:h-24 w-64 bg-white/10 animate-pulse mb-8" />
                    ) : (
                        <div className="mb-8 w-fit relative z-10">
                            <EditableText
                                value={content.aboutHeading}
                                onSave={(val) => handleSave('aboutHeading', val)}
                                canEdit={canEdit}
                                className="font-heading text-6xl md:text-8xl lg:text-[7rem] font-black uppercase text-white/90 leading-none tracking-tighter"
                                lastEditedBy={content.lastUpdatedBy}
                            />
                        </div>
                    )}

                    {isLoading ? (
                        <div className="h-32 w-full bg-white/10 animate-pulse" />
                    ) : (
                        <div className="text-lg md:text-2xl font-mono leading-relaxed text-white/60 max-w-3xl relative z-10">
                            <EditableText
                                value={content.aboutText}
                                onSave={(val) => handleSave('aboutText', val)}
                                canEdit={canEdit}
                                className="w-full"
                                lastEditedBy={content.lastUpdatedBy}
                            />
                        </div>
                    )}
                </div>

                {/* Right Col (Span 5) */}
                <div className="lg:col-span-5 flex flex-col">

                    {/* Headquarters Section */}
                    <div className="flex-1 p-8 md:p-12 lg:p-16 border-b-[4px] border-white/10 relative group hover:bg-white/5 transition-colors duration-500">
                        {isLoading ? (
                            <div className="h-10 w-48 bg-white/10 animate-pulse mb-8" />
                        ) : (
                            <div className="mb-8">
                                <EditableText
                                    value={content.headquartersHeading}
                                    onSave={(val) => handleSave('headquartersHeading', val)}
                                    canEdit={canEdit}
                                    className="font-heading text-4xl md:text-5xl uppercase text-primary-400 font-bold tracking-wider"
                                    lastEditedBy={content.lastUpdatedBy}
                                />
                            </div>
                        )}

                        <div className="font-mono text-base md:text-xl text-white/70 space-y-8">
                            <div className="flex items-start gap-4 md:gap-6">
                                <MapPin className="w-6 h-6 md:w-8 md:h-8 shrink-0 mt-1 text-verve-pink" />
                                {isLoading ? <div className="h-16 w-full bg-white/10 animate-pulse" /> :
                                    <EditableText
                                        value={content.address}
                                        onSave={(val) => handleSave('address', val)}
                                        canEdit={canEdit}
                                        className="w-full leading-relaxed"
                                        lastEditedBy={content.lastUpdatedBy}
                                    />
                                }
                            </div>
                            <div className="flex items-center gap-4 md:gap-6">
                                <Mail className="w-6 h-6 md:w-8 md:h-8 shrink-0 text-white" />
                                {isLoading ? <div className="h-8 w-3/4 bg-white/10 animate-pulse" /> : canEdit ? (
                                    <EditableText
                                        value={content.email}
                                        onSave={(val) => handleSave('email', val)}
                                        canEdit={canEdit}
                                        className="w-full text-white hover:text-primary-300 transition-colors"
                                        lastEditedBy={content.lastUpdatedBy}
                                    />
                                ) : (
                                    <a href={`mailto:${content.email}`} className="text-white hover:text-primary-300 transition-colors hover:underline underline-offset-8 break-all">
                                        {content.email}
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Socials & Find Us */}
                    <div className="p-8 md:p-12 lg:p-16 bg-white text-black relative group flex flex-col justify-center">
                        {isLoading ? (
                            <div className="h-8 w-40 bg-black/10 animate-pulse mb-8" />
                        ) : (
                            <div className="mb-8">
                                <EditableText
                                    value={content.findUsLabel}
                                    onSave={(val) => handleSave('findUsLabel', val)}
                                    canEdit={canEdit}
                                    className="font-heading text-3xl md:text-4xl font-black uppercase tracking-widest"
                                    lastEditedBy={content.lastUpdatedBy}
                                />
                            </div>
                        )}

                        <div className="flex flex-wrap gap-4 md:gap-6">
                            <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="p-4 md:p-5 bg-black text-white rounded-none hover:rotate-[15deg] hover:scale-110 hover:-translate-y-2 transition-all duration-300 shadow-[8px_8px_0_0_#0ea5e9]">
                                <Facebook size={24} className="md:w-8 md:h-8" />
                            </a>
                            <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="p-4 md:p-5 bg-black text-white rounded-none hover:-rotate-[15deg] hover:scale-110 hover:-translate-y-2 transition-all duration-300 shadow-[8px_8px_0_0_#e94560]">
                                <Instagram size={24} className="md:w-8 md:h-8" />
                            </a>
                            <a href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer" className="p-4 md:p-5 bg-black text-white rounded-none hover:rotate-[15deg] hover:scale-110 hover:-translate-y-2 transition-all duration-300 shadow-[8px_8px_0_0_#fcc201]">
                                <Youtube size={24} className="md:w-8 md:h-8" />
                            </a>
                        </div>
                    </div>

                </div>
            </div>

            {/* Bottom Bar */}
            <div className="w-full border-t-[4px] border-white/10 bg-[#050505]">
                <div className="max-w-[1800px] mx-auto p-6 md:p-8 lg:px-12 flex flex-col lg:flex-row justify-between items-center gap-8">
                    <nav className="flex flex-wrap justify-center gap-x-8 gap-y-6 font-mono font-bold uppercase text-xs md:text-sm tracking-widest">
                        {siteConfig.navigation.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                target={item.external ? '_blank' : undefined}
                                rel={item.external ? 'noopener noreferrer' : undefined}
                                className="text-white/40 hover:text-white transition-colors relative group"
                            >
                                {item.label}
                                <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-verve-gold group-hover:w-full transition-all duration-300" />
                            </a>
                        ))}
                    </nav>
                    
                    {isLoading ? (
                        <div className="h-4 w-64 bg-white/10 animate-pulse mt-4 lg:mt-0" />
                    ) : (
                        <div className="font-mono text-xs md:text-sm text-white/30 uppercase tracking-widest text-center mt-4 lg:mt-0">
                            <div className="flex flex-wrap justify-center items-center gap-x-2 gap-y-1">
                                <span>© ALL RIGHTS RESERVED. DESIGNED & DEVELOPED BY <span className="hidden md:inline">&nbsp;</span></span>
                                <span className="relative inline-block text-white/70 font-bold ml-1 group">
                                    <span className="relative z-10">THE LITERARY CIRCLE</span>
                                    {/* Curved Underline SVG */}
                                    <svg 
                                        className="absolute w-[110%] h-[0.7rem] -bottom-2 -left-[5%] text-verve-gold opacity-90 transition-colors duration-300 group-hover:text-verve-pink z-0" 
                                        viewBox="0 0 100 20" 
                                        preserveAspectRatio="none"
                                        style={{ filter: "drop-shadow(0px 2px 4px rgba(0,0,0,0.5))" }}
                                    >
                                        <path 
                                            d="M3,16 Q50,-2 97,16" 
                                            fill="none" 
                                            stroke="currentColor" 
                                            strokeWidth="5" 
                                            strokeLinecap="round" 
                                        />
                                    </svg>
                                </span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </footer>
    );
}
