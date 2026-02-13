import { motion } from 'framer-motion';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';
import { useState } from 'react';

export default function ChangePassword() {
    const { showToast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            showToast('Password changed successfully!', 'success');
        }, 1500);
    };

    const PasswordInput = ({ label, show, setShow }) => (
        <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-[#0D0D0D]/60 font-bold ml-1">{label}</label>
            <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0D0D0D]/40" size={18} />
                <input
                    type={show ? "text" : "password"}
                    className="w-full bg-white/50 border border-[#0D0D0D]/10 rounded-xl py-3 pl-12 pr-12 focus:outline-none focus:border-[#d4a574] focus:ring-1 focus:ring-[#d4a574] transition-all"
                    placeholder="••••••••"
                />
                <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#0D0D0D]/40 hover:text-[#d4a574] transition-colors"
                >
                    {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen pt-24 pb-12 px-6 flex items-center justify-center">
            <div className="w-full max-w-lg">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-panel rounded-2xl p-8 md:p-12"
                >
                    <div className="text-center mb-8">
                        <h2 className="font-serif text-3xl text-[#0D0D0D] mb-2">Change Password</h2>
                        <p className="text-[#0D0D0D]/60 text-sm">Ensure your account uses a long, random password to stay secure.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <PasswordInput label="Current Password" show={showCurrent} setShow={setShowCurrent} />
                        <div className="h-[1px] bg-[#0D0D0D]/5 my-4" />
                        <PasswordInput label="New Password" show={showNew} setShow={setShowNew} />
                        <PasswordInput label="Confirm New Password" show={showConfirm} setShow={setShowConfirm} />

                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full btn-primary rounded-xl py-4 shadow-lg hover:shadow-[#d4a574]/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isLoading ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Updating Password...
                                    </>
                                ) : (
                                    'Update Password'
                                )}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}
