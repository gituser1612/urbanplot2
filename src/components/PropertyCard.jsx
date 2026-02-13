import { motion } from 'framer-motion';
import { MapPin, Bed, Bath, Maximize, Heart } from 'lucide-react';
import clsx from 'clsx';
import { useWishlist } from '../contexts/WishlistContext';
import { useNavigate } from 'react-router-dom';

export default function PropertyCard({ property, index }) {
    const { toggleWishlist, isInWishlist } = useWishlist();
    const navigate = useNavigate();

    const handleCardClick = () => {
        if (property?.id) {
            navigate(`/property/${property.id}`, { state: { property } });
        }
    };

    return (
        <motion.div
            className="group relative cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.215, 0.61, 0.355, 1] }}
            onClick={handleCardClick}
        >
            {/* Image Section */}
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F5F5F7] mb-6">
                <img
                    src={property.image || (property.images && property.images.length > 0 ? property.images[0] : 'https://images.unsplash.com/photo-1600596542815-2495db98dada?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60')}
                    alt={property.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                {/* Minimal Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />

                {/* For Sale Badge (Minimal) */}
                <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-black text-[10px] font-bold uppercase tracking-widest">
                        For Sale
                    </span>
                </div>

                {/* Wishlist Button (Minimal) */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(property);
                    }}
                    className="absolute top-4 right-4 z-10 text-white hover:text-[#EAB308] transition-colors duration-300 drop-shadow-md"
                >
                    <Heart
                        size={24}
                        className={clsx(
                            "transition-colors duration-300",
                            isInWishlist(property.id)
                                ? "fill-[#EAB308] text-[#EAB308]"
                                : "text-white"
                        )}
                        strokeWidth={1.5}
                    />
                </button>
            </div>

            {/* Content Section - Editorial Style */}
            <div className="space-y-3">
                {/* Price & Title Row */}
                <div className="flex justify-between items-baseline border-b border-black/10 pb-3 mb-3 relative">
                    <h3 className="font-['Montserrat'] text-lg font-light text-black tracking-wide">
                        {property.price}
                    </h3>
                    {/* Animated Underline */}
                    <div className="absolute bottom-0 left-0 w-0 h-px bg-black transition-all duration-700 ease-out group-hover:w-full" />
                </div>

                <div className="flex justify-between items-start">
                    <div>
                        <h4 className="font-['Montserrat'] text-sm font-bold uppercase tracking-[0.1em] text-black mb-1">
                            {property.title}
                        </h4>
                        <p className="font-['Montserrat'] text-xs text-gray-500 font-medium uppercase tracking-wider">
                            {property.location}
                        </p>
                    </div>
                </div>

                {/* Specs - Minimal */}
                <div className="flex items-center gap-6 pt-1">
                    <div className="flex items-center gap-2">
                        <span className="font-['Montserrat'] text-xs text-black/60 font-medium uppercase tracking-wider">{property.beds} Beds</span>
                    </div>
                    <div className="w-px h-3 bg-black/10" />
                    <div className="flex items-center gap-2">
                        <span className="font-['Montserrat'] text-xs text-black/60 font-medium uppercase tracking-wider">{property.baths} Baths</span>
                    </div>
                    <div className="w-px h-3 bg-black/10" />
                    <div className="flex items-center gap-2">
                        <span className="font-['Montserrat'] text-xs text-black/60 font-medium uppercase tracking-wider">{property.sqft} sqft</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
