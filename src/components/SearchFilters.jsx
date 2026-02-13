import { useState } from 'react';
import { Check } from 'lucide-react';

export default function SearchFilters({ className }) {
    // State would typically be lifted up or in context, but for UI demo we keep it local or accept props
    // Accepting no props for now to keep it simple as per request, just UI

    return (
        <div className={`space-y-8 ${className}`}>
            {/* Price Range */}
            <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Price Range</label>
                <input type="range" className="w-full accent-[#d4a574] h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer" min="0" max="100" />
                <div className="flex justify-between text-sm font-medium text-gray-700">
                    <span>$0</span>
                    <span>$50M+</span>
                </div>
            </div>

            {/* Bedrooms */}
            <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Bedrooms</label>
                <div className="grid grid-cols-3 gap-2">
                    {['Any', '1 BHK', '2 BHK', '3 BHK', '4 BHK+'].map(opt => (
                        <button key={opt} className="h-10 border border-gray-200 rounded-lg hover:border-[#d4a574] hover:text-[#d4a574] transition-all text-sm font-medium text-gray-600 hover:bg-yellow-50/50">
                            {opt}
                        </button>
                    ))}
                </div>
            </div>

            {/* Area (sqft) */}
            <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Area (sqft)</label>
                <div className="flex gap-4">
                    <input type="number" placeholder="Min" className="w-full h-10 px-3 border border-gray-200 rounded-lg focus:border-[#d4a574] focus:outline-none text-sm" />
                    <input type="number" placeholder="Max" className="w-full h-10 px-3 border border-gray-200 rounded-lg focus:border-[#d4a574] focus:outline-none text-sm" />
                </div>
                <input type="range" className="w-full accent-[#d4a574] h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer" min="500" max="10000" />
            </div>

            {/* Property Type */}
            <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Property Type</label>
                {['Apartment', 'Villa', 'Penthouse', 'Townhouse', 'Estate'].map(type => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer group">
                        <div className="w-5 h-5 border border-gray-300 rounded flex items-center justify-center transition-colors group-hover:border-[#d4a574] bg-white">
                            {/* Mock checked state */}
                            {type === 'Villa' && <Check size={14} className="text-[#d4a574]" />}
                        </div>
                        <span className="text-gray-600 group-hover:text-[#0D0D0D] transition-colors">{type}</span>
                    </label>
                ))}
            </div>

            {/* Amenities */}
            <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Amenities</label>
                <div className="flex flex-wrap gap-2">
                    {['Pool', 'Gym', 'Spa', 'Concierge', 'Parking', 'View'].map(amenity => (
                        <button key={amenity} className="px-3 py-1 border border-gray-200 rounded-full text-xs text-gray-500 hover:border-[#EAB308] hover:text-[#EAB308] transition-colors">
                            {amenity}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
