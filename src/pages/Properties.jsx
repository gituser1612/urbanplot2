import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PropertyCard from '../components/PropertyCard';
import { allProperties } from '../data/mockProperties';
import SearchFilters from '../components/SearchFilters';

export default function Properties() {
    const [searchParams] = useSearchParams();
    const [activeTab, setActiveTab] = useState('new');
    const [displayProperties, setDisplayProperties] = useState([]);
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    // Initial load and URL param handling
    useEffect(() => {
        const type = searchParams.get('type');
        if (type === 'buy') {
            setActiveTab('buy');
        } else if (type === 'rent') {
            setActiveTab('rent');
        } else {
            setActiveTab('new');
        }
        window.scrollTo(0, 0);
    }, [searchParams]);

    // Filter properties based on active tab
    useEffect(() => {
        let filtered = [];
        switch (activeTab) {
            case 'buy':
                filtered = allProperties.filter(p => p.listing_type === 'buy');
                break;
            case 'rent':
                filtered = allProperties.filter(p => p.listing_type === 'rent');
                break;
            case 'new':
            default:
                // Latest 6 properties sorted by created_at DESC
                filtered = [...allProperties]
                    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
                    .slice(0, 6);
                break;
        }
        setDisplayProperties(filtered);
    }, [activeTab]);

    const tabs = [
        { id: 'new', label: 'New Listed' },
        { id: 'buy', label: 'Buy' },
        { id: 'rent', label: 'Rent' }
    ];

    return (
        <div className="min-h-screen bg-[#F5F5F0] text-[#0D0D0D] font-sans selection:bg-[#d4a574] selection:text-white">
            <Navbar variant="dark" />

            <main className="pt-28 pb-20 px-4 md:px-8 max-w-[1600px] mx-auto min-h-screen">
                {/* Header Section */}
                <div className="mb-12">
                    <h1 className="font-['Montserrat'] font-bold text-4xl md:text-5xl text-[#0D0D0D] mb-4">
                        {activeTab === 'new' ? 'Latest Additions' :
                            activeTab === 'buy' ? 'Properties for Sale' :
                                'Properties for Rent'}
                    </h1>
                    <p className="text-[#0D0D0D]/60 max-w-2xl text-lg font-light">
                        Discover the finest luxury properties curated for your lifestyle.
                    </p>
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-8 border-b border-[#0D0D0D]/10 mb-10 overflow-x-auto">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`pb-4 text-sm font-bold uppercase tracking-widest transition-colors relative whitespace-nowrap ${activeTab === tab.id ? 'text-[#0D0D0D]' : 'text-[#0D0D0D]/40 hover:text-[#0D0D0D]'
                                }`}
                        >
                            {tab.label}
                            {activeTab === tab.id && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#d4a574]"
                                />
                            )}
                        </button>
                    ))}
                </div>

                {/* Filters & Count */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div className="text-sm font-medium text-[#0D0D0D]/60">
                        Showing {displayProperties.length} properties
                    </div>
                </div>

                {/* Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-8"
                >
                    <AnimatePresence mode='popLayout'>
                        {displayProperties.map((property, index) => (
                            <PropertyCard key={property.id} property={property} index={index} />
                        ))}
                    </AnimatePresence>
                </motion.div>

                {displayProperties.length === 0 && (
                    <div className="text-center py-20">
                        <h3 className="text-xl font-medium text-[#0D0D0D]/40">No properties found in this category.</h3>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}
