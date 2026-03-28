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

export function SimpleFooter() {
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
        <footer id="contact" className="w-full bg-gray-900 border-t border-gray-800 py-12 px-4 sm:px-6 lg:px-8 mt-auto z-10 relative">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* About Section */}
                    <div className="space-y-4">
                        {isLoading ? (
                            <div className="h-8 w-32 bg-gray-800 rounded animate-pulse" />
                        ) : (
                            <EditableText
                                value={content.aboutHeading}
                                onSave={(val) => handleSave('aboutHeading', val)}
                                canEdit={canEdit}
                                className="font-merriweather text-xl font-bold text-white"
                                lastEditedBy={content.lastUpdatedBy}
                            />
                        )}
                        {isLoading ? (
                            <div className="h-20 w-full bg-gray-800 rounded animate-pulse" />
                        ) : (
                            <EditableText
                                value={content.aboutText}
                                onSave={(val) => handleSave('aboutText', val)}
                                canEdit={canEdit}
                                className="font-spectral text-gray-300 leading-relaxed"
                                lastEditedBy={content.lastUpdatedBy}
                            />
                        )}
                        <div className="flex gap-4 pt-4">
                            <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                <Youtube size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Contact Section */}
                    <div className="space-y-4">
                        {isLoading ? (
                            <div className="h-8 w-40 bg-gray-800 rounded animate-pulse" />
                        ) : (
                            <EditableText
                                value={content.headquartersHeading}
                                onSave={(val) => handleSave('headquartersHeading', val)}
                                canEdit={canEdit}
                                className="font-merriweather text-xl font-bold text-white"
                                lastEditedBy={content.lastUpdatedBy}
                            />
                        )}
                        <div className="space-y-3 font-spectral text-gray-300">
                            <div className="flex items-start gap-3">
                                <MapPin size={20} className="shrink-0 mt-1 text-gray-400" />
                                {isLoading ? (
                                    <div className="h-12 w-full bg-gray-800 rounded animate-pulse" />
                                ) : (
                                    <EditableText
                                        value={content.address}
                                        onSave={(val) => handleSave('address', val)}
                                        canEdit={canEdit}
                                        className="leading-relaxed"
                                        lastEditedBy={content.lastUpdatedBy}
                                    />
                                )}
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail size={20} className="shrink-0 text-gray-400" />
                                {isLoading ? (
                                    <div className="h-6 w-3/4 bg-gray-800 rounded animate-pulse" />
                                ) : canEdit ? (
                                    <EditableText
                                        value={content.email}
                                        onSave={(val) => handleSave('email', val)}
                                        canEdit={canEdit}
                                        className="w-full hover:text-white"
                                        lastEditedBy={content.lastUpdatedBy}
                                    />
                                ) : (
                                    <a href={`mailto:${content.email}`} className="hover:text-white transition-colors">
                                        {content.email}
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 font-spectral text-sm text-gray-400">
                    <p>© {new Date().getFullYear()} The Literary Circle. All rights reserved.</p>
                    <p>Designed & Developed By The Literary Circle</p>
                </div>
            </div>
        </footer>
    );
}
