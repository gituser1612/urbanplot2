import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Camera } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { useState } from 'react';

export default function Profile() {
    const { user } = useAuth();
    const { showToast } = useToast();
    const [isLoading, setIsLoading] = useState(false);

    // Mock form handlers
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            showToast('Profile updated successfully!', 'success');
        }, 1000);
    };

    return (
        <div className="min-h-screen pt-24 pb-12 px-6">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-panel rounded-2xl p-8 md:p-12 relative overflow-hidden"
                >
                    <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-[#d4a574]/20 to-[#0D0D0D]/20" />

                    <div className="relative flex flex-col md:flex-row gap-8 items-start">
                        {/* Avatar Section */}
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-32 h-32 rounded-full border-4 border-white/10 overflow-hidden shadow-2xl relative group cursor-pointer">
                                <div className="w-full h-full bg-gradient-to-br from-[#d4a574] to-[#b8941f] flex items-center justify-center text-white text-4xl font-serif font-bold">
                                    {user?.name?.charAt(0) || 'U'}
                                </div>
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <Camera className="text-white" />
                                </div>
                            </div>
                            <div className="text-center">
                                <h2 className="font-serif text-2xl text-[#0D0D0D]">{user?.name || 'User Name'}</h2>
                                <p className="text-[#0D0D0D]/50 text-sm">Member since 2024</p>
                            </div>
                        </div>

                        {/* Form Section */}
                        <div className="flex-1 w-full">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="font-serif text-xl border-b-2 border-[#d4a574] pb-2 px-1">Personal Information</h3>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs uppercase tracking-widest text-[#0D0D0D]/60 font-bold ml-1">Full Name</label>
                                        <div className="relative">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0D0D0D]/40" size={18} />
                                            <input
                                                type="text"
                                                defaultValue={user?.name}
                                                className="w-full bg-white/50 border border-[#0D0D0D]/10 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-[#d4a574] focus:ring-1 focus:ring-[#d4a574] transition-all"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs uppercase tracking-widest text-[#0D0D0D]/60 font-bold ml-1">Email Address</label>
                                        <div className="relative">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0D0D0D]/40" size={18} />
                                            <input
                                                type="email"
                                                defaultValue={user?.email}
                                                disabled
                                                className="w-full bg-black/5 border border-[#0D0D0D]/5 rounded-xl py-3 pl-12 pr-4 text-[#0D0D0D]/50 cursor-not-allowed"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs uppercase tracking-widest text-[#0D0D0D]/60 font-bold ml-1">Phone Number</label>
                                        <div className="relative">
                                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0D0D0D]/40" size={18} />
                                            <input
                                                type="tel"
                                                className="w-full bg-white/50 border border-[#0D0D0D]/10 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-[#d4a574] focus:ring-1 focus:ring-[#d4a574] transition-all"
                                                placeholder="+1 (555) 000-0000"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs uppercase tracking-widest text-[#0D0D0D]/60 font-bold ml-1">Location</label>
                                        <div className="relative">
                                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0D0D0D]/40" size={18} />
                                            <input
                                                type="text"
                                                className="w-full bg-white/50 border border-[#0D0D0D]/10 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-[#d4a574] focus:ring-1 focus:ring-[#d4a574] transition-all"
                                                placeholder="New York, NY"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-6 flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="btn-primary rounded-xl px-8 py-3 shadow-lg hover:shadow-[#d4a574]/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                                    >
                                        {isLoading ? (
                                            <>
                                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                Saving...
                                            </>
                                        ) : (
                                            'Save Changes'
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
