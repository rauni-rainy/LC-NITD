import { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Menu, X, LogIn, User, Users, Lock, Unlock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { useAuth } from '../../context';
import { LoginModal, SetPasswordModal, UserProfileModal } from '../auth';

function AccessDeniedModal({ isOpen, onClose, role }: { isOpen: boolean; onClose: () => void; role: string }) {
    const isLCite = role === 'LCite';

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                    onClick={onClose}
                >
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                        className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-gray-700"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="p-8 text-center">
                            <div className="flex justify-center mb-6">
                                <div className="p-4 bg-red-500/20 rounded-full">
                                    <X className="w-10 h-10 text-red-400" />
                                </div>
                            </div>

                            <h2 className="text-2xl md:text-3xl font-merriweather text-white font-bold mb-4">
                                Stop there!
                            </h2>

                            <p className="text-gray-300 font-spectral leading-relaxed mb-6">
                                {isLCite
                                    ? "This section is reserved for the most elite members of the Circle. You aren't elite enough yet."
                                    : "Only the members of the Circle are allowed beyond this."
                                }
                            </p>

                            <button
                                onClick={onClose}
                                className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors font-medium"
                            >
                                Got it
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export function Header() {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, needsPasswordSetup, isLoading } = useAuth();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [showAccessDenied, setShowAccessDenied] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (user && needsPasswordSetup) {
            setShowPasswordModal(true);
        }
    }, [user, needsPasswordSetup]);

    const handleAuthButtonClick = () => {
        if (user) {
            setIsProfileModalOpen(true);
        } else {
            setIsLoginModalOpen(true);
        }
        setIsMobileMenuOpen(false);
    };

    const handleMembersClick = () => {
        setIsMobileMenuOpen(false);
        if (!user) {
            setIsLoginModalOpen(true);
            return;
        }
        if (user.admin) {
            navigate('/members');
        } else {
            setShowAccessDenied(true);
        }
    };

    const isActive = (path: string) => location.pathname === path;
    const isDarkTheme = ['/', '/verve', '/nitmunxiv', '/auditions', '/dejavu'].includes(location.pathname);

    const theme = {
        navBg: isDarkTheme
            ? (isScrolled ? 'bg-black/80 backdrop-blur-xl border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] py-2' : 'bg-black/40 backdrop-blur-lg border-white/5 py-4')
            : (isScrolled ? 'bg-white/95 backdrop-blur-xl border-gray-200 shadow-lg py-2' : 'bg-white/80 backdrop-blur-lg border-white/40 shadow-sm py-4'),
        logoText: isDarkTheme ? 'text-white/90 group-hover:text-white' : 'text-gray-800 group-hover:text-gray-900',
        linkBase: isDarkTheme ? 'text-gray-300' : 'text-gray-600',
        linkActiveBg: isDarkTheme ? 'bg-white/10' : 'bg-gray-200/60',
        linkActiveText: isDarkTheme ? 'text-white' : 'text-gray-900',
        divider: isDarkTheme ? 'border-white/10' : 'border-gray-300',
        mobileToggle: isDarkTheme ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900',
        mobileLink: isDarkTheme ? 'text-gray-300 hover:text-white hover:bg-white/5' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100',
    };

    return (
        <>
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                className={`fixed top-4 left-1/2 -translate-x-1/2 w-[98%] max-w-[1400px] z-50 transition-all duration-500 rounded-full border ${theme.navBg}`}
            >
                <div className="px-4 md:px-8">
                    <div className="flex items-center justify-between">
                        {/* Title & Logo */}
                        <Link to="/" className="flex items-center gap-3 group">
                            <motion.img
                                whileHover={{ rotate: 180 }}
                                transition={{ duration: 0.6, ease: "easeInOut" }}
                                src="images/team/LClogo.webp"
                                alt="The Literary Circle Logo"
                                className="h-10 md:h-12 w-auto opacity-90 group-hover:opacity-100"
                            />
                            <h1 className={`hidden 2xl:block font-merriweather text-xl tracking-wide transition-colors duration-300 ${theme.logoText}`}>
                                The Literary Circle
                            </h1>
                        </Link>

                        {/* Desktop Links (Lift Buttons) */}
                        <div className="hidden lg:flex flex-1 items-center justify-end ml-4">
                            <ul className={`flex items-center justify-end gap-1 xl:gap-3 text-xs xl:text-sm whitespace-nowrap ${theme.linkBase}`}>
                                <li>
                                    <Link to="/verve" className={`lift-component interaction-ripple group ${isActive('/verve') ? `${theme.linkActiveText} ${theme.linkActiveBg} shadow-[0_0_15px_rgba(255,255,255,0.1)]` : ''}`}>
                                        <span className="relative z-10">Verve</span>
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/nitmunxiv" className={`lift-component interaction-sweep group ${isActive('/nitmunxiv') ? `${theme.linkActiveText} ${theme.linkActiveBg} shadow-[0_0_15px_rgba(14,165,233,0.2)] ${isDarkTheme ? 'text-primary-300' : 'text-primary-600'}` : ''}`}>
                                        <span className="relative z-10 font-medium">NITMUN</span>
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/auditions" className={`lift-component interaction-spotlight group ${isActive('/auditions') ? `${theme.linkActiveText} ${theme.linkActiveBg} shadow-[0_0_15px_rgba(14,165,233,0.3)]` : ''}`}>
                                        <span className="relative z-10">Membership Drive</span>
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/dejavu" className={`lift-component interaction-blur group ${isActive('/dejavu') ? `${theme.linkActiveText} ${theme.linkActiveBg} opacity-100 blur-0` : ''}`}>
                                        <span className="relative z-10">Déjà Vu</span>
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/team" className={`lift-component interaction-team group flex items-center gap-1.5 ${isActive('/team') ? `${theme.linkActiveText} ${theme.linkActiveBg}` : ''}`}>
                                        <span className="relative z-10">Team</span>
                                        <Users size={14} className={`silhouettes absolute right-1 z-0 ${isActive('/team') ? 'opacity-30 translate-y-0' : ''}`} />
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/alumni" className={`lift-component interaction-golden group ${isActive('/alumni') ? `${isDarkTheme ? 'text-yellow-100' : 'text-yellow-700'} ${theme.linkActiveBg} shadow-[0_0_15px_rgba(252,211,77,0.2)]` : ''}`}>
                                        <span className="relative z-10">Alumni</span>
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/blog" className={`lift-component interaction-typewriter group ${isActive('/blog') ? `${theme.linkActiveText} ${theme.linkActiveBg}` : ''}`}>
                                        <span className="relative z-10">Blog</span>
                                    </Link>
                                </li>
                                <li>
                                    <a href="https://darkestwhiteblog.wordpress.com/" target="_blank" rel="noopener noreferrer" className="lift-component interaction-invert group">
                                        <span className="relative z-10 transition-colors">Darkest White</span>
                                    </a>
                                </li>
                                {user && user.role !== 'student' && user.role !== 'LCite' && (
                                    <li>
                                        <button onClick={handleMembersClick} className={`lift-component interaction-admin group flex items-center gap-1.5 ${isDarkTheme ? 'text-primary-400' : 'text-primary-600'}`}>
                                            <span className="relative z-10 group-hover:text-primary-300">Admin</span>
                                        </button>
                                    </li>
                                )}
                            </ul>

                            <div className={`pl-4 ml-4 border-l ${theme.divider}`}>
                                {!isLoading && (
                                    <button
                                        onClick={handleAuthButtonClick}
                                        className={`lift-component group flex items-center gap-2 px-4 py-2 font-medium rounded-full transition-all duration-300 overflow-hidden ${user
                                            ? `${theme.linkActiveBg} ${isDarkTheme ? 'border-white/20' : 'border-gray-300'} ${theme.linkActiveText}`
                                            : 'bg-primary-600/80 border-primary-500/50 text-white hover:bg-primary-500'
                                            }`}
                                    >
                                        <div className="relative z-10 flex items-center gap-2">
                                            {user ? (
                                                <>
                                                    <User size={16} />
                                                    <span className="text-sm">{user.userId}</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Lock size={16} className="group-hover:hidden" />
                                                    <Unlock size={16} className="hidden group-hover:block text-yellow-300" />
                                                    <span className="text-sm tracking-wide">Enter</span>
                                                </>
                                            )}
                                        </div>
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className={`lg:hidden p-2 transition-colors ${theme.mobileToggle}`}
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>

                    {/* Mobile Menu (Glassmorphic Drawer) */}
                    <AnimatePresence>
                        {isMobileMenuOpen && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="lg:hidden overflow-hidden"
                            >
                                <div className={`pt-6 pb-4 mt-4 border-t space-y-2 ${theme.divider}`}>
                                    <Link to="/verve" onClick={() => setIsMobileMenuOpen(false)} className={`block px-4 py-2 rounded-lg transition-colors ${theme.mobileLink}`}>Verve</Link>
                                    <Link to="/nitmunxiv" onClick={() => setIsMobileMenuOpen(false)} className={`block px-4 py-2 rounded-lg transition-colors ${theme.mobileLink}`}>NITMUN</Link>
                                    <Link to="/auditions" onClick={() => setIsMobileMenuOpen(false)} className={`block px-4 py-2 rounded-lg transition-colors ${theme.mobileLink}`}>Membership Drive</Link>
                                    <Link to="/dejavu" onClick={() => setIsMobileMenuOpen(false)} className={`block px-4 py-2 rounded-lg transition-colors ${theme.mobileLink}`}>Déjà Vu</Link>
                                    <Link to="/team" onClick={() => setIsMobileMenuOpen(false)} className={`block px-4 py-2 rounded-lg transition-colors ${theme.mobileLink}`}>Team</Link>
                                    <Link to="/alumni" onClick={() => setIsMobileMenuOpen(false)} className={`block px-4 py-2 rounded-lg transition-colors ${theme.mobileLink}`}>Alumni</Link>
                                    <Link to="/blog" onClick={() => setIsMobileMenuOpen(false)} className={`block px-4 py-2 rounded-lg transition-colors ${theme.mobileLink}`}>Blog</Link>
                                    {user && user.role !== 'student' && user.role !== 'LCite' && (
                                        <button onClick={handleMembersClick} className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${theme.mobileLink}`}>Admin</button>
                                    )}

                                    {!isLoading && (
                                        <button
                                            onClick={handleAuthButtonClick}
                                            className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 font-medium rounded-lg text-white bg-primary-600/80 hover:bg-primary-500 transition-colors"
                                        >
                                            {user ? <><User size={18} /> {user.userId}</> : <><LogIn size={18} /> Login</>}
                                        </button>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.nav>

            <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
            <UserProfileModal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} />
            <SetPasswordModal isOpen={showPasswordModal} onClose={() => setShowPasswordModal(false)} />
            <AccessDeniedModal isOpen={showAccessDenied} onClose={() => setShowAccessDenied(false)} role={user?.role || 'student'} />
        </>
    );
}
