import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, X, Building2, Wallet, Check, ChevronDown } from 'lucide-react';
import { useSearch } from '../contexts/SearchContext';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';

const PROPERTY_TYPES = [
    { id: 'Apartment', label: 'Apartment', icon: Building2 },
    { id: 'Villa', label: 'Villa', icon: Building2 }, // Using generic icon for now, can be specific if available
    { id: 'Penthouse', label: 'Penthouse', icon: Building2 },
    { id: 'Rental', label: 'Rental', icon: Wallet },
    { id: 'Townhouse', label: 'Townhouse', icon: Building2 },
    { id: 'Estate', label: 'Luxury Estate', icon: Building2 },
];

const PRICE_RANGES = [
    { label: 'Under ₹25k', min: 0, max: 25000 },
    { label: '₹25k - ₹50k', min: 25000, max: 50000 },
    { label: '₹50k - ₹1L', min: 50000, max: 100000 },
    { label: '₹1L - ₹2L', min: 100000, max: 200000 },
    { label: 'Above ₹2L', min: 200000, max: 10000000 },
];

export default function SearchPanel() {
    const { isSearchOpen, closeSearch, filters, updateFilter, clearFilters, activeFilterCount } = useSearch();
    const navigate = useNavigate();
    const panelRef = useRef(null);

    // Close on escape key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') closeSearch();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [closeSearch]);

    // Prevent body scroll when open
    useEffect(() => {
        if (isSearchOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isSearchOpen]);

    const handleTypeToggle = (typeId) => {
        const currentTypes = filters.type;
        const newTypes = currentTypes.includes(typeId)
            ? currentTypes.filter(t => t !== typeId)
            : [...currentTypes, typeId];
        updateFilter('type', newTypes);
    };

    const handlePriceRangeSelect = (range) => {
        updateFilter('minPrice', range.min);
        updateFilter('maxPrice', range.max === 10000000 ? '' : range.max); // Clear max if "Above"
    };

    const handleSearch = () => {
        navigate('/properties');
        closeSearch();
    };

    return (
        <AnimatePresence>
            {isSearchOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeSearch}
                        className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm"
                    />

                    {/* Panel */}
                    <motion.div
                        ref={panelRef}
                        initial={{ y: '-100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '-100%' }}
                        transition={{ type: "spring", damping: 30, stiffness: 300 }}
                        className="fixed top-0 left-0 right-0 z-[90] bg-luxury-cream border-b border-luxury-gold/20 shadow-2xl max-h-[85vh] overflow-y-auto"
                    >
                        <div className="container mx-auto px-6 py-12">
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="font-serif text-3xl text-luxury-charcoal">Find Your Home</h2>
                                <button
                                    onClick={closeSearch}
                                    className="p-2 hover:bg-luxury-gold/10 rounded-full transition-colors text-luxury-charcoal/60 hover:text-luxury-charcoal"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                                {/* Location Search */}
                                <div className="space-y-4">
                                    <label className="text-xs font-bold uppercase tracking-widest text-luxury-charcoal/60">Location</label>
                                    <div className="relative group">
                                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gold w-5 h-5 group-focus-within:scale-110 transition-transform" />
                                        <input
                                            type="text"
                                            value={filters.location}
                                            onChange={(e) => updateFilter('location', e.target.value)}
                                            placeholder="Search by city, neighborhood..."
                                            className="w-full bg-white h-14 pl-12 pr-4 rounded-lg border border-luxury-charcoal/10 focus:border-luxury-gold outline-none transition-all placeholder:text-gray-400 font-sans"
                                        />
                                    </div>
                                </div>

                                {/* Property Type */}
                                <div className="space-y-4">
                                    <label className="text-xs font-bold uppercase tracking-widest text-luxury-charcoal/60">Property Type</label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {PROPERTY_TYPES.map((type) => {
                                            const isSelected = filters.type.includes(type.id);
                                            const Icon = type.icon;
                                            return (
                                                <button
                                                    key={type.id}
                                                    onClick={() => handleTypeToggle(type.id)}
                                                    className={clsx(
                                                        "flex items-center gap-3 px-4 py-3 rounded-lg border transition-all duration-300 text-sm font-medium",
                                                        isSelected
                                                            ? "bg-luxury-gold text-white border-luxury-gold shadow-md"
                                                            : "bg-white border-luxury-charcoal/10 text-luxury-charcoal hover:border-luxury-gold/50"
                                                    )}
                                                >
                                                    <Icon size={16} className={isSelected ? "text-white" : "text-luxury-gold"} />
                                                    {type.label}
                                                    {isSelected && <Check size={14} className="ml-auto" />}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Price Range */}
                                <div className="space-y-4">
                                    <label className="text-xs font-bold uppercase tracking-widest text-luxury-charcoal/60">Price Range (₹)</label>
                                    <div className="flex gap-4 mb-4">
                                        <input
                                            type="number"
                                            value={filters.minPrice}
                                            onChange={(e) => updateFilter('minPrice', e.target.value)}
                                            placeholder="Min"
                                            className="w-full h-12 px-4 rounded-lg border border-luxury-charcoal/10 focus:border-luxury-gold outline-none bg-white"
                                        />
                                        <span className="self-center text-gray-400">-</span>
                                        <input
                                            type="number"
                                            value={filters.maxPrice}
                                            onChange={(e) => updateFilter('maxPrice', e.target.value)}
                                            placeholder="Max"
                                            className="w-full h-12 px-4 rounded-lg border border-luxury-charcoal/10 focus:border-luxury-gold outline-none bg-white"
                                        />
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {PRICE_RANGES.map((range) => (
                                            <button
                                                key={range.label}
                                                onClick={() => handlePriceRangeSelect(range)}
                                                className="px-3 py-1.5 rounded-full text-xs border border-luxury-charcoal/10 hover:border-luxury-gold hover:text-luxury-gold transition-colors bg-white"
                                            >
                                                {range.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Footer Actions */}
                            <div className="mt-12 pt-8 border-t border-luxury-charcoal/10 flex flex-col sm:flex-row justify-between items-center gap-4">
                                <button
                                    onClick={clearFilters}
                                    className="text-sm text-luxury-charcoal/60 hover:text-red-500 transition-colors uppercase tracking-wider font-bold"
                                >
                                    Clear All Filters
                                </button>
                                <button
                                    onClick={handleSearch}
                                    className="px-10 py-4 bg-luxury-charcoal text-white font-bold uppercase tracking-[0.2em] rounded-lg hover:bg-black hover:shadow-lg hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto"
                                >
                                    Search Properties {activeFilterCount() > 0 && `(${activeFilterCount()})`}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
