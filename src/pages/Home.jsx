import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import PropertyCard from '../components/PropertyCard';
import Testimonials from '../components/Testimonials';
import AuthPage from '../components/AuthPage';
import { ArrowRight } from 'lucide-react';
import { useProperties } from '../contexts/PropertyContext';

import { newListed, nearbyProperties } from '../data/mockProperties';
import luxuryVilla1 from '../assets/images/luxury-villa-1.jpg';
import luxuryVilla2 from '../assets/images/luxury-villa-2.jpg';
import luxuryVilla3 from '../assets/images/luxury-villa-3.jpg';
import luxuryVilla4 from '../assets/images/luxury-villa-4.jpg';
import luxuryVilla5 from '../assets/images/luxury-villa-5.jpg';
import urbanLuxe from '../assets/images/urban-luxe.jpg';
import golfCourse from '../assets/images/golf-course.jpg';
import ranch from '../assets/images/ranch.jpg';

const SectionHeader = ({ title, showLink = true, linkText = "View All", onLinkClick }) => (
    <div className="flex items-end justify-between mb-12">
        <div>
            <h2 className="font-['Montserrat'] font-light text-3xl md:text-5xl uppercase tracking-[0.1em] text-[#0D0D0D] mb-4">{title}</h2>
            <div className="h-px w-24 bg-[#0D0D0D] transition-all duration-700 ease-out hover:w-48" />
        </div>
        {showLink && (
            <button
                onClick={onLinkClick}
                className="group flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-black hover:text-[#EAB308] transition-colors"
            >
                {linkText}
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>
        )}
    </div>
);

export default function Home() {
    const { getApprovedProperties } = useProperties(); // Use Context
    const [showAuth, setShowAuth] = useState(false);
    const [visibleNewListed, setVisibleNewListed] = useState(8);
    const [visibleNearby, setVisibleNearby] = useState(8);

    // Get dynamic properties
    const approvedProperties = getApprovedProperties();
    const newListed = approvedProperties.slice(0, 12); // Show newest 12
    const nearbyProperties = approvedProperties.slice().reverse().slice(0, 8); // Just a different slice for demo

    const lifestyleTypes = [
        { name: 'Waterfront', count: 128, image: luxuryVilla2 },
        { name: 'Mountain View', count: 64, image: luxuryVilla1 },
        { name: 'Urban Luxe', count: 256, image: urbanLuxe },
        { name: 'Eco-Friendly', count: 42, image: luxuryVilla3 },
        { name: 'Historic', count: 18, image: luxuryVilla5 },
        { name: 'Minimalist', count: 95, image: luxuryVilla4 },
        { name: 'Golf Course', count: 33, image: golfCourse },
        { name: 'Ranch', count: 12, image: ranch },
    ];


    return (
        <div className="bg-luxury-cream min-h-screen selection:bg-luxury-gold selection:text-white pb-0">
            <Navbar onLoginClick={() => setShowAuth(true)} variant="transparent" enableIntro={true} />
            <Hero />

            {/* Main Content Area */}
            <main className="max-w-[1600px] mx-auto px-4 md:px-8 pb-24 relative z-10 w-full">
                <div className="space-y-32 mt-24 text-luxury-charcoal">
                    {/* SECTION 1: New Listed */}
                    <section id="featured-listings">
                        <SectionHeader title="Newly Listed" onLinkClick={() => setVisibleNewListed(prev => Math.min(prev + 8, newListed.length))} />
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6">
                            {newListed.slice(0, visibleNewListed).map((property, index) => (
                                <PropertyCard key={property.id} property={property} index={index} />
                            ))}
                        </div>
                        {visibleNewListed < newListed.length && (
                            <div className="flex justify-center mt-12">
                                <button
                                    onClick={() => setVisibleNewListed(prev => Math.min(prev + 8, newListed.length))}
                                    className="px-8 py-3 bg-white border border-luxury-gold text-luxury-charcoal font-medium uppercase tracking-wider hover:bg-luxury-gold hover:text-white transition-all duration-300 shadow-sm"
                                >
                                    View More Properties
                                </button>
                            </div>
                        )}
                    </section>

                    {/* SECTION 2: Nearby */}
                    <section>
                        <SectionHeader title="Properties Nearby" onLinkClick={() => setVisibleNearby(prev => Math.min(prev + 8, nearbyProperties.length))} />
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6">
                            {nearbyProperties.slice(0, visibleNearby).map((property, index) => (
                                <PropertyCard key={property.id} property={property} index={index} />
                            ))}
                        </div>
                        {visibleNearby < nearbyProperties.length && (
                            <div className="flex justify-center mt-12">
                                <button
                                    onClick={() => setVisibleNearby(prev => Math.min(prev + 8, nearbyProperties.length))}
                                    className="px-8 py-3 bg-white border border-luxury-gold text-luxury-charcoal font-medium uppercase tracking-wider hover:bg-luxury-gold hover:text-white transition-all duration-300 shadow-sm"
                                >
                                    View More Nearby
                                </button>
                            </div>
                        )}
                    </section>

                    {/* SECTION 3: Browse by Lifestyle */}
                    <section className="py-10">
                        <SectionHeader title="Lifestyle" showLink={false} />

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
                            {lifestyleTypes.map((type, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: index * 0.1, ease: [0.215, 0.61, 0.355, 1] }}
                                    className="group cursor-pointer"
                                    whileHover="hover"
                                >
                                    <div className="relative overflow-hidden aspect-[4/5] bg-[#F5F5F7] mb-6">
                                        <motion.div
                                            variants={{
                                                hover: { scale: 1.05 }
                                            }}
                                            transition={{ duration: 0.7, ease: "easeOut" }}
                                            className="w-full h-full"
                                        >
                                            <img
                                                src={type.image}
                                                alt={type.name}
                                                className="w-full h-full object-cover filter grayscale-[10%] group-hover:grayscale-0 transition-all duration-700 ease-out"
                                            />
                                        </motion.div>

                                        {/* Minimal overlay on hover only */}
                                        <motion.div
                                            variants={{
                                                hover: { opacity: 1 }
                                            }}
                                            initial={{ opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="absolute inset-0 bg-black/10"
                                        />
                                    </div>

                                    <div className="flex flex-col items-center">
                                        <motion.h3
                                            className="font-['Montserrat'] text-sm font-bold uppercase tracking-[0.2em] text-[#0D0D0D] mb-2 text-center"
                                            variants={{
                                                hover: { y: -2 }
                                            }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            {type.name}
                                        </motion.h3>
                                        <div className="w-8 h-px bg-[#0D0D0D]/20 mb-2 group-hover:w-16 transition-all duration-500 ease-out" />
                                        <p className="font-sans text-[10px] text-[#0D0D0D]/60 uppercase tracking-widest">
                                            {type.count} Properties
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>

            {/* Bottom CTA Section - Editorial Style */}
            <section className="py-40 bg-black relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-40">
                    <img
                        src={luxuryVilla2}
                        alt="Luxury Home"
                        className="w-full h-full object-cover filter grayscale"
                    />
                </div>

                <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                    >
                        <p className="font-['Montserrat'] text-zinc-400 text-xs md:text-sm uppercase tracking-[0.3em] mb-8">
                            Exclusive Living
                        </p>
                        <h2 className="font-['Montserrat'] font-light text-4xl md:text-7xl text-white mb-10 tracking-widest leading-tight uppercase">
                            Find Your <br /> <span className="font-bold">Sanctuary</span>
                        </h2>

                        <div className="flex flex-col md:flex-row items-center justify-center gap-8 mt-12">
                            <button
                                onClick={() => {
                                    const element = document.getElementById('featured-listings');
                                    element?.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="group h-14 px-12 bg-white text-black font-['Montserrat'] font-bold tracking-[0.2em] text-xs uppercase hover:bg-[#EAB308] hover:text-white transition-all duration-500 flex items-center gap-3"
                            >
                                Browse Collection
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                            </button>
                            <a
                                href="mailto:concierge@urbanplot.com"
                                className="h-14 px-12 border border-white/30 text-white font-['Montserrat'] font-bold tracking-[0.2em] text-xs uppercase hover:bg-white hover:text-black transition-all duration-500 flex items-center justify-center"
                            >
                                Contact Concierge
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            <Testimonials />
            <Footer />

            {/* Auth Modal */}
            <AnimatePresence>
                {showAuth && <AuthPage onClose={() => setShowAuth(false)} />}
            </AnimatePresence>
        </div>
    );
}

