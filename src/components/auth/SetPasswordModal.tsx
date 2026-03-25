import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Key, Check, X } from 'lucide-react';
import { useAuth } from '../../context';

interface SetPasswordModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SetPasswordModal({ isOpen, onClose }: SetPasswordModalProps) {
    const { user, setPassword } = useAuth();
    const [passwordValue, setPasswordValue] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSave = async () => {
        if (!passwordValue.trim()) return;

        setIsSubmitting(true);
        setError(null);

        const result = await setPassword(passwordValue.trim());

        if (result.success) {
            setIsSuccess(true);
        } else {
            setError(result.error || 'Failed to set password');
        }

        setIsSubmitting(false);
    };

    const handleFinalClose = () => {
        setPasswordValue('');
        setIsSuccess(false);
        setError(null);
        onClose();
    };

    const handleSetLater = () => {
        handleFinalClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="relative w-full max-w-md bg-gradient-to-br from-white via-gray-50 to-primary-50 rounded-2xl shadow-2xl overflow-hidden"
                    >
                        <div className="h-2 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-700" />

                        <div className="p-8">
                            {!isSuccess ? (
                                <>
                                    <div className="text-center mb-6">
                                        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                                            <Key className="w-8 h-8 text-primary-600" />
                                        </div>
                                        <h2 className="text-xl font-cormorant font-semibold text-gray-800">
                                            Set Your Password
                                        </h2>
                                        <p className="text-sm text-gray-500 mt-2 font-spectral">
                                            You haven't set your password for our site yet. Please set it now to login from any device without needing your email id.
                                        </p>
                                    </div>

                                    <div className="mb-6">
                                        <input
                                            type="password"
                                            value={passwordValue}
                                            onChange={e => setPasswordValue(e.target.value)}
                                            placeholder="Enter your new password here"
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all duration-200 bg-white/80 font-spectral"
                                        />
                                    </div>

                                    {error && (
                                        <div className="text-red-500 text-sm text-center py-2 bg-red-50 rounded-lg mb-4">
                                            {error}
                                        </div>
                                    )}

                                    <div className="flex gap-4">
                                        <button
                                            onClick={handleSave}
                                            disabled={!passwordValue.trim() || isSubmitting}
                                            className="flex-1 py-3.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-lg shadow-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
                                        >
                                            <Check className="w-5 h-5" />
                                            {isSubmitting ? 'Saving...' : 'Save'}
                                        </button>
                                        <button
                                            onClick={handleSetLater}
                                            disabled={isSubmitting}
                                            className="flex-1 py-3.5 bg-white border-2 border-gray-200 text-gray-700 font-semibold rounded-lg shadow-sm hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
                                        >
                                            <X className="w-5 h-5 text-gray-400" />
                                            Set Later
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center"
                                >
                                    <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                                        <Check className="w-8 h-8 text-green-600" />
                                    </div>
                                    <h2 className="text-xl font-cormorant font-semibold text-gray-800 mb-4">
                                        Password Set Successfully!
                                    </h2>
                                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6 text-left">
                                        <p className="text-sm text-gray-600 font-spectral leading-relaxed">
                                            Your login credentials are - User Id - <strong className="text-gray-900">{user?.userId}</strong>, password <strong className="text-gray-900">{passwordValue}</strong>.
                                            <br /><br />
                                            Please note them if you wish to login from any device without needing your college id. Else you can always login using your institute mail.
                                        </p>
                                    </div>
                                    <button
                                        onClick={handleFinalClose}
                                        className="w-full py-3.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-lg shadow-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                                    >
                                        Let's Gooooo!
                                    </button>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
