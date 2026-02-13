import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Building2,
    Users,
    MessageSquare,
    LogOut,
    Menu,
    X,
    ChevronRight,
    Search,
    Bell
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function AdminLayout() {
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
        { icon: Building2, label: 'Properties', path: '/admin/properties' },
        { icon: Users, label: 'Users', path: '/admin/users' },
        { icon: MessageSquare, label: 'Inquiries', path: '/admin/inquiries' },
    ];

    const isActive = (path) => {
        if (path === '/admin' && location.pathname !== '/admin') return false;
        return location.pathname.startsWith(path);
    };

    return (
        <div className="min-h-screen bg-[#F5F5F0] flex">
            {/* Sidebar (Desktop) */}
            <motion.aside
                initial={false}
                animate={{ width: isSidebarOpen ? 280 : 80 }}
                className="hidden md:flex flex-col bg-white border-r border-[#0D0D0D]/5 h-screen sticky top-0 z-40 shadow-sm"
            >
                {/* Header */}
                <div className="h-20 flex items-center justify-between px-6 border-b border-[#0D0D0D]/5">
                    <AnimatePresence mode='wait'>
                        {isSidebarOpen && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="font-['Montserrat'] font-light tracking-[0.2em] uppercase text-sm text-[#0D0D0D]"
                            >
                                Urban<span className="font-bold">Admin</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="p-2 rounded-lg hover:bg-black/5 text-[#0D0D0D]/50 hover:text-[#0D0D0D] transition-colors"
                    >
                        {isSidebarOpen ? <Menu size={20} /> : <ChevronRight size={20} />}
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 py-8 px-4 space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group ${isActive(item.path)
                                    ? 'bg-[#0D0D0D] text-white shadow-lg'
                                    : 'text-[#0D0D0D]/60 hover:bg-[#d4a574]/10 hover:text-[#d4a574]'
                                }`}
                        >
                            <item.icon
                                size={20}
                                strokeWidth={isActive(item.path) ? 2 : 1.5}
                                className={isActive(item.path) ? 'text-[#d4a574]' : ''}
                            />
                            <AnimatePresence>
                                {isSidebarOpen && (
                                    <motion.span
                                        initial={{ opacity: 0, width: 0 }}
                                        animate={{ opacity: 1, width: 'auto' }}
                                        exit={{ opacity: 0, width: 0 }}
                                        className="font-medium text-sm whitespace-nowrap overflow-hidden"
                                    >
                                        {item.label}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </Link>
                    ))}
                </nav>

                {/* User Info / Logout */}
                <div className="p-4 border-t border-[#0D0D0D]/5">
                    <button
                        onClick={handleLogout}
                        className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-500/80 hover:bg-red-50 hover:text-red-600 transition-all ${!isSidebarOpen ? 'justify-center' : ''
                            }`}
                    >
                        <LogOut size={20} strokeWidth={1.5} />
                        {isSidebarOpen && <span className="font-medium text-sm">Log Out</span>}
                    </button>
                </div>
            </motion.aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Topbar */}
                <header className="h-20 bg-white/80 backdrop-blur-md border-b border-[#0D0D0D]/5 sticky top-0 z-30 px-8 flex items-center justify-between">
                    <div className="md:hidden">
                        {/* Mobile Menu Toggle */}
                        <button onClick={() => setIsMobileMenuOpen(true)}>
                            <Menu className="text-[#0D0D0D]" />
                        </button>
                    </div>

                    {/* Search Bar */}
                    <div className="hidden md:flex items-center gap-3 bg-[#F5F5F0] px-4 py-2.5 rounded-full w-96 border border-transparent focus-within:border-[#d4a574]/30 focus-within:bg-white transition-all">
                        <Search size={18} className="text-[#0D0D0D]/40" />
                        <input
                            type="text"
                            placeholder="Search properties, users..."
                            className="bg-transparent border-none outline-none text-sm w-full placeholder:text-[#0D0D0D]/30"
                        />
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-6">
                        <button className="relative text-[#0D0D0D]/60 hover:text-[#d4a574] transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                        </button>

                        <div className="flex items-center gap-3 pl-6 border-l border-[#0D0D0D]/10">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold text-[#0D0D0D]">{user?.name}</p>
                                <p className="text-xs text-[#0D0D0D]/50 capitalize">{user?.role}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4a574] to-[#b8941f] flex items-center justify-center text-white shadow-md font-serif font-bold">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content */}
                <main className="flex-1 p-8 overflow-y-auto">
                    <Outlet />
                </main>
            </div>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="fixed inset-0 bg-black/50 z-50 md:hidden"
                        />
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            className="fixed inset-y-0 left-0 w-64 bg-white z-50 md:hidden shadow-2xl flex flex-col"
                        >
                            <div className="h-20 flex items-center justify-between px-6 border-b border-[#0D0D0D]/5">
                                <span className="font-['Montserrat'] font-light tracking-[0.2em] uppercase text-sm text-[#0D0D0D]">
                                    Urban<span className="font-bold">Admin</span>
                                </span>
                                <button onClick={() => setIsMobileMenuOpen(false)}>
                                    <X size={20} className="text-[#0D0D0D]/50" />
                                </button>
                            </div>
                            <nav className="flex-1 py-8 px-4 space-y-2">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 ${isActive(item.path)
                                                ? 'bg-[#0D0D0D] text-white shadow-lg'
                                                : 'text-[#0D0D0D]/60 hover:bg-[#d4a574]/10 hover:text-[#d4a574]'
                                            }`}
                                    >
                                        <item.icon size={20} strokeWidth={isActive(item.path) ? 2 : 1.5} className={isActive(item.path) ? 'text-[#d4a574]' : ''} />
                                        <span className="font-medium text-sm">{item.label}</span>
                                    </Link>
                                ))}
                            </nav>
                            <div className="p-4 border-t border-[#0D0D0D]/5">
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-500/80 hover:bg-red-50"
                                >
                                    <LogOut size={20} />
                                    <span className="font-medium text-sm">Log Out</span>
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
