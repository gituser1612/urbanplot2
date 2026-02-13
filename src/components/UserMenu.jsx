import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { User, Settings, Lock, CreditCard, LogOut, Edit2, LayoutDashboard } from 'lucide-react';
import { useRef, useEffect } from 'react';

export default function UserMenu({ user, logout, onClose }) {
    const menuRef = useRef(null);

    // Handle click outside to close
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                onClose();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [onClose]);

    const menuItems = [
        { icon: User, label: 'Update Profile', path: '/profile' },
        { icon: Lock, label: 'Change Password', path: '/change-password' },
        { icon: Settings, label: 'Settings', path: '/settings' },
        { icon: CreditCard, label: 'Subscription', path: '/subscription' },
    ];

    return (
        <motion.div
            ref={menuRef}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-14 right-0 w-[280px] bg-white/95 backdrop-blur-md rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] border border-black/5 z-[60] overflow-hidden"
        >
            {/* User Header */}
            <div className="p-4 border-b border-black/5 bg-gradient-to-br from-white/50 to-transparent">
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4a574] to-[#b8941f] flex items-center justify-center text-white shadow-md">
                        <span className="font-serif font-bold text-lg">
                            {user?.name?.charAt(0).toUpperCase() || 'U'}
                        </span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <h4 className="font-['Montserrat'] font-bold text-[#0D0D0D] text-sm truncate">
                            {user?.name || 'User'}
                        </h4>
                        <p className="text-[#0D0D0D]/50 text-xs truncate font-medium">
                            {user?.email || 'user@example.com'}
                        </p>
                    </div>
                </div>
            </div>

            {/* Menu Items */}
            <div className="p-2 space-y-1">
                {/* Admin Link */}
                {user?.role === 'admin' && (
                    <Link
                        to="/admin"
                        onClick={onClose}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#d4a574] hover:text-[#b8941f] hover:bg-[#d4a574]/10 transition-all duration-200 group mb-1"
                    >
                        <LayoutDashboard size={16} strokeWidth={1.5} />
                        <span className="text-sm font-bold">Admin Panel</span>
                    </Link>
                )}

                {menuItems.map((item, index) => (
                    <Link
                        key={index}
                        to={item.path}
                        onClick={onClose}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#0D0D0D]/70 hover:text-[#0D0D0D] hover:bg-black/5 transition-all duration-200 group"
                    >
                        <item.icon size={16} strokeWidth={1.5} className="group-hover:text-[#d4a574] transition-colors" />
                        <span className="text-sm font-medium">{item.label}</span>
                    </Link>
                ))}
            </div>

            {/* Divider */}
            <div className="h-[1px] bg-black/5 mx-2 my-1" />

            {/* Logout */}
            <div className="p-2">
                <button
                    onClick={() => {
                        logout();
                        onClose();
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-500/80 hover:text-red-600 hover:bg-red-50 transition-all duration-200 group"
                >
                    <LogOut size={16} strokeWidth={1.5} className="group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium">Log Out</span>
                </button>
            </div>
        </motion.div>
    );
}
