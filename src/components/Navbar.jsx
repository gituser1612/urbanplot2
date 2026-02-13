import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Search, Heart, User, Menu, X } from 'lucide-react';
import clsx from 'clsx';
import { useWishlist } from '../contexts/WishlistContext';
import { useAuth } from '../contexts/AuthContext';
import UserMenu from './UserMenu';

import { useToast } from '../contexts/ToastContext';
import ContactModal from './ContactModal';

export default function Navbar({ onLoginClick, variant = 'transparent' }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);
    const { scrollY } = useScroll();
    const { wishlist } = useWishlist();
    const { user, logout } = useAuth();
    const { showToast } = useToast();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50);
    });

    // Close mobile menu on resize > 768px
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 768) {
                setIsMobileMenuOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Prevent scrolling when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMobileMenuOpen]);

    const navLinks = [
        { name: 'Buy', href: '/properties?type=buy' },
        { name: 'Rent', href: '/properties?type=rent' },
        { name: 'Featured', href: '#featured-listings' }, // Updated to anchor
        { name: 'Contact', action: () => setIsContactModalOpen(true) } // Updated to action
    ];

    const mobileLinks = [
        { name: 'Buy', href: '#' },
        { name: 'Rent', href: '#' },
        { name: 'Featured', href: '#' },
        { name: 'Contact', href: '#' },
    ];

    const mobileUserLinks = user?.role === 'admin'
        ? [
            { name: 'Admin Panel', href: '/admin' },
            { name: 'Settings', href: '/settings' },
            { name: 'Contact', action: () => { setIsContactModalOpen(true); setIsMobileMenuOpen(false); } }
        ]
        : [
            { name: 'My Account', href: '/profile' },
            { name: 'Favorites', href: '/wishlist' },
            { name: 'Contact', action: () => { setIsContactModalOpen(true); setIsMobileMenuOpen(false); } },
            { name: 'Settings', href: '/settings' }
        ];

    return (
        <>
            <motion.nav
                className={clsx(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] flex items-center justify-between px-6 md:px-16",
                    (isScrolled || variant === 'dark' || variant === 'solid') ? "h-[72px] bg-[#0D0D0D]/85 backdrop-blur-[20px] shadow-[0_10px_40px_rgba(0,0,0,0.6)] border-b border-[#F5F5F0]/10" : "h-[88px] bg-transparent"
                )}
            >
                {/* LEFT: LOGO */}
                <div className="flex items-center z-50">
                    <Link
                        to="/"
                        className="group flex flex-col justify-center"
                    >
                        <span className={clsx(
                            "font-['Montserrat'] font-light tracking-[0.3em] uppercase text-xl transition-all duration-500 group-hover:text-[#d4a574] group-hover:tracking-[0.4em]",
                            isScrolled ? "text-[#F5F5F0]" : "text-[#F5F5F0]"
                        )}>
                            UrbanPlot
                        </span>
                    </Link>
                </div>

                {/* CENTER: NAV LINKS (Desktop) */}
                <div className="hidden lg:flex items-center gap-14">
                    {navLinks.map((link, i) => (
                        link.action ? (
                            <button
                                key={link.name}
                                onClick={link.action}
                                className="relative text-[11px] uppercase tracking-[0.27em] text-[rgba(245,245,240,0.6)] hover:text-[#F5F5F0] transition-colors duration-400 font-light font-['Montserrat'] group py-2"
                            >
                                {link.name}
                                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#d4a574] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-350 ease-[cubic-bezier(0.4,0,0.2,1)] origin-left mt-2" style={{ top: 'calc(100% + 2px)' }} />
                            </button>
                        ) : (
                            <Link
                                key={link.name}
                                to={link.href}
                                className="relative text-[11px] uppercase tracking-[0.27em] text-[rgba(245,245,240,0.6)] hover:text-[#F5F5F0] transition-colors duration-400 font-light font-['Montserrat'] group py-2"
                            >
                                {link.name}
                                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#d4a574] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-350 ease-[cubic-bezier(0.4,0,0.2,1)] origin-left mt-2" style={{ top: 'calc(100% + 2px)' }} />
                            </Link>
                        )
                    ))}
                </div>

                {/* RIGHT: ACTION BUTTONS */}
                <div className="flex items-center gap-6">
                    {/* Search Icon */}
                    <Link
                        to="/search"
                        className="w-10 h-10 rounded-full flex items-center justify-center text-[rgba(245,245,240,0.6)] hover:text-[#d4a574] hover:bg-white/5 hover:border hover:border-[#d4a574]/30 hover:scale-105 active:scale-95 transition-all duration-350"
                    >
                        <Search strokeWidth={1.5} size={20} />
                    </Link>

                    {user ? (
                        <>
                            {/* Heart Icon (Desktop) */}
                            <Link to="/wishlist" className="hidden md:flex relative group/wishlist">
                                <div className="w-10 h-10 rounded-full flex items-center justify-center text-[rgba(245,245,240,0.6)] hover:text-[#d4a574] hover:bg-white/5 hover:border hover:border-[#d4a574]/30 transition-all duration-350">
                                    <Heart strokeWidth={1.5} size={20} />
                                </div>
                                {wishlist.length > 0 && (
                                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#d4a574] text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-[#0D0D0D]">
                                        {wishlist.length}
                                    </span>
                                )}
                            </Link>

                            {/* User Menu Dropdown (Desktop) */}
                            <div className="hidden md:block relative">
                                <button
                                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                    className="hidden md:flex w-10 h-10 rounded-full items-center justify-center text-[rgba(245,245,240,0.6)] hover:text-[#d4a574] hover:bg-white/5 hover:border hover:border-[#d4a574]/30 hover:scale-105 active:scale-95 transition-all duration-350"
                                    aria-label="Account"
                                >
                                    <User strokeWidth={1.5} size={20} />
                                </button>

                                <AnimatePresence>
                                    {isUserMenuOpen && (
                                        <UserMenu
                                            user={user}
                                            logout={logout}
                                            onClose={() => setIsUserMenuOpen(false)}
                                        />
                                    )}
                                </AnimatePresence>
                            </div>
                        </>
                    ) : (
                        /* Login Link (Desktop) */
                        <Link
                            to="/login"
                            className="hidden md:flex px-6 py-2 rounded-full border border-[rgba(245,245,240,0.2)] text-[rgba(245,245,240,0.8)] text-xs font-bold uppercase tracking-widest hover:border-[#d4a574] hover:text-[#d4a574] transition-all duration-350"
                        >
                            Login
                        </Link>
                    )}

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setIsMobileMenuOpen(true)}
                        className="lg:hidden w-10 h-10 flex items-center justify-center text-[rgba(245,245,240,0.7)] hover:text-[#d4a574] transition-colors"
                    >
                        <Menu strokeWidth={1.5} size={24} />
                    </button>
                </div>
            </motion.nav >

            {/* MOBILE MENU DRAWER */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
                        />

                        {/* Drawer */}
                        <motion.div
                            className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-sm bg-[#0D0D0D] border-l border-[#F5F5F0]/10 shadow-2xl flex flex-col"
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        >
                            {/* Drawer Header */}
                            <div className="flex items-center justify-between p-8 border-b border-[#F5F5F0]/5">
                                <span className="font-['Montserrat'] font-light tracking-[0.2em] uppercase text-lg text-[#F5F5F0]">
                                    Menu
                                </span>
                                <button
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="w-10 h-10 flex items-center justify-center text-[rgba(245,245,240,0.6)] hover:text-[#d4a574] transition-colors rounded-full hover:bg-white/5"
                                >
                                    <X strokeWidth={1.5} size={24} />
                                </button>
                            </div>

                            {/* Scrollable Content */}
                            <div className="flex-1 overflow-y-auto py-8 px-8 flex flex-col justify-center">
                                <nav className="flex flex-col gap-6">
                                    {navLinks.map((link, i) => (
                                        link.action ? (
                                            <motion.button
                                                key={link.name}
                                                onClick={() => {
                                                    link.action();
                                                    setIsMobileMenuOpen(false);
                                                }}
                                                className="font-['Montserrat'] font-light text-3xl md:text-4xl text-[#F5F5F0] hover:text-[#d4a574] transition-colors flex items-center gap-4 group text-left"
                                                initial={{ x: 20, opacity: 0 }}
                                                animate={{ x: 0, opacity: 1 }}
                                                transition={{ delay: 0.1 + (i * 0.05) }}
                                            >
                                                <span className="w-0 group-hover:w-8 h-[1px] bg-[#d4a574] transition-all duration-300" />
                                                {link.name}
                                            </motion.button>
                                        ) : (
                                            <motion.div
                                                key={link.name}
                                                initial={{ x: 20, opacity: 0 }}
                                                animate={{ x: 0, opacity: 1 }}
                                                transition={{ delay: 0.1 + (i * 0.05) }}
                                            >
                                                <Link
                                                    to={link.href}
                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                    className="font-['Montserrat'] font-light text-3xl md:text-4xl text-[#F5F5F0] hover:text-[#d4a574] transition-colors flex items-center gap-4 group"
                                                >
                                                    <span className="w-0 group-hover:w-8 h-[1px] bg-[#d4a574] transition-all duration-300" />
                                                    {link.name}
                                                </Link>
                                            </motion.div>
                                        )
                                    ))}
                                </nav>

                                {user && (
                                    <>
                                        <div className="w-full h-[1px] bg-[#F5F5F0]/10 my-10" />

                                        <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                                            {mobileUserLinks.map((item, i) => (
                                                item.action ? (
                                                    <motion.button
                                                        key={item.name}
                                                        onClick={item.action}
                                                        className="font-['Montserrat'] text-xs uppercase tracking-[0.2em] text-[#F5F5F0]/50 hover:text-[#d4a574] transition-colors flex items-center gap-2 text-left"
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        transition={{ delay: 0.4 + (i * 0.05) }}
                                                    >
                                                        <div className="w-1 h-1 rounded-full bg-[#d4a574]" />
                                                        {item.name}
                                                    </motion.button>
                                                ) : (
                                                    <motion.div
                                                        key={item.name}
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        transition={{ delay: 0.4 + (i * 0.05) }}
                                                    >
                                                        <Link
                                                            to={item.href}
                                                            onClick={() => setIsMobileMenuOpen(false)}
                                                            className="font-['Montserrat'] text-xs uppercase tracking-[0.2em] text-[#F5F5F0]/50 hover:text-[#d4a574] transition-colors flex items-center gap-2"
                                                        >
                                                            <div className="w-1 h-1 rounded-full bg-[#d4a574]" />
                                                            {item.name}
                                                        </Link>
                                                    </motion.div>
                                                )
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Drawer Footer */}
                            <div className="p-8 border-t border-[#F5F5F0]/5">
                                {user ? (
                                    <button
                                        onClick={() => {
                                            logout();
                                            showToast('Logged out successfully', 'premium', 'Goodbye');
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className="w-full py-4 border border-[#d4a574]/30 text-[#d4a574] font-['Montserrat'] text-xs uppercase tracking-[0.2em] hover:bg-[#d4a574] hover:text-[#0D0D0D] transition-all duration-300"
                                    >
                                        Log Out
                                    </button>
                                ) : (
                                    <Link
                                        to="/login"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="flex items-center justify-center w-full py-4 border border-[#d4a574]/30 text-[#d4a574] font-['Montserrat'] text-xs uppercase tracking-[0.2em] hover:bg-[#d4a574] hover:text-[#0D0D0D] transition-all duration-300"
                                    >
                                        Get Started
                                    </Link>
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
        </>
    );
}
