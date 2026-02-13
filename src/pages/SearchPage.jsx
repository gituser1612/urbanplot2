import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Filter, ChevronDown, Check, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PropertyCard from '../components/PropertyCard';
import SearchFilters from '../components/SearchFilters';
// Import mock data or use context
// For now, let's assume we have some data or I'll create a dummy list locally for the UI

import { allProperties as MOCK_PROPERTIES } from '../data/mockProperties';

export default function SearchPage() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isFilterOpen, setIsFilterOpen] = useState(false); // For mobile

    // Sort State
    const [sortBy, setSortBy] = useState('Newest');
    const [isSortOpen, setIsSortOpen] = useState(false);

    // Filter Logic (Basic for UI demo)
    const [filters, setFilters] = useState({
        location: '',
        type: [],
        priceRange: [0, 50000000],
        bedrooms: []
    });

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleFilterSheet = () => setIsFilterOpen(!isFilterOpen);

    return (
        <div className="min-h-screen bg-[#F5F5F0] text-[#0D0D0D] font-sans selection:bg-[#d4a574] selection:text-white">
            <Navbar variant="dark" />

            {/* SEARCH HERO */}
            <div className="relative pt-32 pb-12 px-6 md:px-16 bg-[#0D0D0D] text-white overflow-hidden">
                {/* Background Decor */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                    <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[#d4a574]/5 blur-[120px]" />
                    <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-900/10 blur-[100px]" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-serif text-4xl md:text-5xl lg:text-6xl text-center mb-8"
                    >
                        Find Your <span className="text-[#d4a574] italic">Sanctuary</span>
                    </motion.h1>

                    {/* Search Bar Container */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="max-w-4xl mx-auto bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-2 md:p-3 flex flex-col md:flex-row gap-2 shadow-2xl"
                    >
                        {/* Location Input */}
                        <div className="flex-1 relative group">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#d4a574] transition-colors">
                                <MapPin size={20} />
                            </div>
                            <input
                                type="text"
                                placeholder="Location, City, or Zip..."
                                className="w-full h-12 md:h-14 bg-transparent pl-12 pr-4 text-white placeholder:text-gray-400 focus:outline-none border-b md:border-b-0 md:border-r border-white/10 transition-all font-light"
                            />
                        </div>

                        {/* Property Type Input (Mock) */}
                        <div className="flex-1 relative group bg-white/5 rounded-xl md:bg-transparent">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                <Search size={20} />
                            </div>
                            <input
                                type="text"
                                placeholder="Property Type (e.g. Villa)"
                                className="w-full h-12 md:h-14 bg-transparent pl-12 pr-4 text-white placeholder:text-gray-400 focus:outline-none transition-all font-light"
                            />
                        </div>

                        {/* Search Button */}
                        <button className="h-12 md:h-14 px-8 bg-[#d4a574] hover:bg-[#CA9A06] text-[#0D0D0D] font-bold uppercase tracking-widest rounded-xl transition-all shadow-[0_0_20px_rgba(234,179,8,0.3)] hover:shadow-[0_0_30px_rgba(234,179,8,0.5)] active:scale-95">
                            Search
                        </button>
                    </motion.div>

                    {/* Quick Filters */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-wrap justify-center gap-3 mt-6"
                    >
                        {['Penthouse', 'Villa', 'Seafront', 'New Development', 'Under 50M'].map((chip, i) => (
                            <button key={i} className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-[#d4a574]/50 text-sm text-gray-300 transition-all">
                                {chip}
                            </button>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* MAIN CONTENT */}
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-12 flex flex-col lg:flex-row gap-12">

                {/* SIDEBAR FILTERS (Desktop) */}
                <aside className="hidden lg:block w-80 shrink-0 space-y-8 sticky top-32 h-[calc(100vh-140px)] overflow-y-auto no-scrollbar pb-10">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="font-serif text-2xl text-[#0D0D0D]">Filters</h3>
                        <button className="text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-[#d4a574] transition-colors">Reset All</button>
                    </div>

                    {/* Filter Components would go here - importing FilterPanel or rebuilding parts for Sidebar */}
                    {/* Filter Components */}
                    <SearchFilters />
                </aside>

                {/* RESULTS GRID */}
                <main className="flex-1">
                    {/* Results Header */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                        <p className="text-gray-500 font-light">
                            Showing <span className="text-[#0D0D0D] font-medium">{MOCK_PROPERTIES.length}</span> luxury properties
                        </p>

                        <div className="flex items-center gap-4 w-full md:w-auto">
                            {/* Mobile Filter Toggle */}
                            <button
                                onClick={toggleFilterSheet}
                                className="lg:hidden flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm text-sm font-bold uppercase tracking-wider"
                            >
                                <Filter size={16} /> Filters
                            </button>

                            {/* Sort Dropdown */}
                            <div className="relative flex-1 md:flex-none">
                                <button
                                    onClick={() => setIsSortOpen(!isSortOpen)}
                                    className="w-full md:w-48 flex items-center justify-between px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm text-sm font-medium hover:border-[#d4a574] transition-colors"
                                >
                                    <span>Sort: {sortBy}</span>
                                    <ChevronDown size={16} className={`transition-transformDuration-300 ${isSortOpen ? 'rotate-180' : ''}`} />
                                </button>

                                <AnimatePresence>
                                    {isSortOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            className="absolute right-0 top-full mt-2 w-full md:w-48 bg-white border border-gray-100 rounded-xl shadow-xl z-20 overflow-hidden"
                                        >
                                            {['Newest', 'Price (Low-High)', 'Price (High-Low)', 'Featured'].map(opt => (
                                                <button
                                                    key={opt}
                                                    onClick={() => { setSortBy(opt); setIsSortOpen(false); }}
                                                    className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50 transition-colors flex items-center justify-between"
                                                >
                                                    {opt}
                                                    {sortBy === opt && <Check size={14} className="text-[#d4a574]" />}
                                                </button>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>

                    {/* Properties Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 gap-8">
                        {MOCK_PROPERTIES.map((property, index) => (
                            <PropertyCard key={property.id} property={property} index={index} />
                        ))}
                    </div>
                </main>
            </div>

            <Footer />

            {/* MOBILE FILTER SHEET (Bottom Sheet) */}
            <AnimatePresence>
                {isFilterOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsFilterOpen(false)}
                            className="fixed inset-0 bg-black/50 z-[60] lg:hidden backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed bottom-0 left-0 right-0 bg-white z-[70] rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] lg:hidden max-h-[85vh] overflow-y-auto"
                        >
                            <div className="p-6">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="font-serif text-2xl">Filters</h3>
                                    <button onClick={() => setIsFilterOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                                        <X size={24} />
                                    </button>
                                </div>

                                {/* Mobile Filter Content */}
                                <div className="pb-20">
                                    <SearchFilters />

                                    {/* Action Buttons */}
                                    <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 flex gap-4 z-10">
                                        <button onClick={() => setIsFilterOpen(false)} className="flex-1 h-12 rounded-xl border border-gray-200 font-bold uppercase tracking-wider text-xs">Clear</button>
                                        <button onClick={() => setIsFilterOpen(false)} className="flex-1 h-12 rounded-xl bg-[#0D0D0D] text-white font-bold uppercase tracking-wider text-xs shadow-lg">Show Properties</button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
