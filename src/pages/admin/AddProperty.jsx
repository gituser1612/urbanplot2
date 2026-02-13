import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
    Upload, DollarSign, MapPin, Home, Layout, Bed, Bath, FileText,
    Check, X, Plus, Star, Video, Image as ImageIcon, Trash2
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabaseClient';
import RichTextEditor from '../../components/admin/RichTextEditor';
import ImageUploader from '../../components/admin/ImageUploader';

const AMENITIES_LIST = [
    "Gym/Fitness Center", "Swimming Pool", "Parking", "Housekeeping",
    "24/7 Security", "Power Backup", "Clubhouse", "Children's Play Area",
    "Spa/Wellness Center", "Elevator/Lift", "Garden", "Fire Safety",
    "CCTV Surveillance", "Jogging Track", "Indoor Games", "Rooftop Lounge"
];

const PROPERTY_TYPES = [
    "Apartment", "Villa", "Penthouse", "Studio", "Townhouse",
    "Luxury Estate", "Mansion", "Duplex", "PG"
];

export default function AddProperty() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [uploading, setUploading] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        // Basic Details
        title: '',
        listing_type: 'SELL', // SELL or RENT
        price: '',
        property_type: 'Apartment',
        description: '', // HTML content
        status: 'published', // draft, published

        // Location
        locationText: '', // Display address

        // Specs
        bedrooms: '',
        bathrooms: '',
        area_sqft: '',
        floor_number: '',
        total_floors: '',
        furnishing_status: 'Semi-Furnished',
        possession_date: '',
        year_built: '',

        // Collections
        amenities: [],
        landmarks: [], // Array of { name, type, distance, time }
        images: [], // Array of strings (URLs)
        video_url: '',
        virtual_tour_url: '',

        // Meta
        is_featured: false,
        tags: []
    });

    // Temp state for custom landmark input
    const [newLandmark, setNewLandmark] = useState({ name: '', type: 'School', distance: '', time: '' });

    useEffect(() => {
        if (!user) {
            // navigate('/login'); 
        }
    }, [user, navigate]);


    // Handlers
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleDescriptionChange = (content) => {
        setFormData(prev => ({ ...prev, description: content }));
    };

    const handleAmenityToggle = (amenity) => {
        setFormData(prev => {
            const current = prev.amenities || [];
            if (current.includes(amenity)) {
                return { ...prev, amenities: current.filter(a => a !== amenity) };
            } else {
                return { ...prev, amenities: [...current, amenity] };
            }
        });
    };

    // Landmark Handlers
    const addLandmark = () => {
        if (!newLandmark.name || !newLandmark.distance) return;
        setFormData(prev => ({
            ...prev,
            landmarks: [...prev.landmarks, { ...newLandmark }]
        }));
        setNewLandmark({ name: '', type: 'School', distance: '', time: '' });
    };

    const removeLandmark = (index) => {
        setFormData(prev => ({
            ...prev,
            landmarks: prev.landmarks.filter((_, i) => i !== index)
        }));
    };

    // Image Upload Handlers
    const handleImageUpload = async (files) => {
        setUploading(true);
        const newImages = [];

        try {
            for (const file of files) {
                const fileExt = file.name.split('.').pop();
                const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
                const filePath = `${fileName}`;

                const { error: uploadError } = await supabase.storage
                    .from('property-images')
                    .upload(filePath, file);

                if (uploadError) throw uploadError;

                const { data: { publicUrl } } = supabase.storage
                    .from('property-images')
                    .getPublicUrl(filePath);

                newImages.push(publicUrl);
            }

            setFormData(prev => ({
                ...prev,
                images: [...prev.images, ...newImages]
            }));

        } catch (err) {
            console.error('Upload failed:', err);
            alert('Failed to upload images. Please try again.');
        } finally {
            setUploading(false);
        }
    };

    const removeImage = (index) => {
        setFormData(prev => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index)
        }));
    };

    const setFeaturedImage = (index) => {
        setFormData(prev => {
            const images = [...prev.images];
            const featured = images.splice(index, 1)[0];
            images.unshift(featured); // Move to start
            return { ...prev, images };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        if (!user) {
            setError("You must be logged in.");
            setLoading(false);
            return;
        }

        if (formData.images.length < 4) {
            setError("Minimum 4 images are required for a premium listing.");
            setLoading(false);
            window.scrollTo(0, 0);
            return;
        }

        try {
            const propertyPayload = {
                user_id: user.id,
                property_name: formData.title,
                listing_type: formData.listing_type,
                price: parseFloat(formData.price),
                location: formData.locationText,
                property_type: formData.property_type,
                description: formData.description,
                status: 'available', // System status
                publish_status: formData.status,

                // Specs
                bedrooms: parseInt(formData.bedrooms) || 0,
                bathrooms: parseInt(formData.bathrooms) || 0,
                area_sqft: parseInt(formData.area_sqft) || 0,
                floor_number: parseInt(formData.floor_number) || 0,
                total_floors: parseInt(formData.total_floors) || 0,
                furnishing_status: formData.furnishing_status,
                year_built: parseInt(formData.year_built) || undefined,
                possession_date: formData.possession_date || null,

                // JSON Data
                amenities: formData.amenities,
                landmarks: formData.landmarks,
                images: formData.images,
                developer_info: {}, // Placeholder for now

                // Meta
                is_featured: formData.is_featured,
                video_url: formData.video_url,
                virtual_tour_url: formData.virtual_tour_url,
                tags: formData.tags
            };

            const { data, error: insertError } = await supabase
                .from('properties')
                .insert([propertyPayload])
                .select();

            if (insertError) throw insertError;

            if (data && data.length > 0) {
                navigate(`/property/${data[0].id}`);
            } else {
                navigate('/');
            }

        } catch (err) {
            console.error('Error submitting property:', err);
            setError(err.message || "Failed to create listing");
            window.scrollTo(0, 0);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-[#fcfbf9] min-h-screen font-sans selection:bg-luxury-gold selection:text-white">
            <Helmet>
                <title>List Premium Property | UrbanPlot</title>
            </Helmet>
            <Navbar variant="solid" />

            <main className="pt-32 pb-24 px-4 md:px-8 max-w-5xl mx-auto">
                <div className="text-center mb-10">
                    <span className="text-xs font-bold tracking-[0.2em] text-luxury-gold uppercase">Admin Panel</span>
                    <h1 className="font-serif text-4xl md:text-5xl text-luxury-charcoal mt-3 mb-6">Create New Listing</h1>
                    <div className="h-0.5 w-16 bg-luxury-gold mx-auto" />
                </div>

                <div className="bg-white shadow-[0_2px_40px_rgba(0,0,0,0.04)] border border-stone-100 rounded-xl overflow-hidden">
                    {error && (
                        <div className="p-4 bg-red-50 border-b border-red-100 text-red-700 text-sm font-medium text-center">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="divide-y divide-stone-100">
                        {/* SECTION 1: BASIC INFO */}
                        <div className="p-8 md:p-10 space-y-8">
                            <div className="flex justify-between items-center">
                                <h3 className="font-serif text-2xl text-luxury-charcoal flex items-center gap-3">
                                    <Home className="w-5 h-5 text-luxury-gold" /> Basic Details
                                </h3>
                                <div className="flex items-center gap-4 bg-stone-50 p-1.5 rounded-lg border border-stone-200">
                                    {['SELL', 'RENT'].map((type) => (
                                        <button
                                            key={type}
                                            type="button"
                                            onClick={() => setFormData(prev => ({ ...prev, listing_type: type }))}
                                            className={`px-6 py-2 rounded-md text-sm font-bold tracking-wider transition-all
                                                ${formData.listing_type === type
                                                    ? 'bg-luxury-charcoal text-white shadow-md'
                                                    : 'text-stone-500 hover:text-stone-800'}`}
                                        >
                                            {type}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                                <div className="md:col-span-2">
                                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Property Title</label>
                                    <input
                                        type="text"
                                        name="title"
                                        required
                                        value={formData.title}
                                        onChange={handleChange}
                                        placeholder="e.g. Ultra-Luxury 4BHK Sky Villa in Worli"
                                        className="w-full px-0 py-3 text-xl bg-transparent border-b-2 border-stone-200 focus:border-luxury-charcoal outline-none transition-colors placeholder:text-stone-300 font-serif"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Property Type</label>
                                    <select
                                        name="property_type"
                                        value={formData.property_type}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-lg focus:border-luxury-charcoal outline-none transition-colors"
                                    >
                                        {PROPERTY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
                                        {formData.listing_type === 'SELL' ? 'Price (INR)' : 'Rent per Month (INR)'}
                                    </label>
                                    <div className="relative">
                                        <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                                        <input
                                            type="number"
                                            name="price"
                                            required
                                            value={formData.price}
                                            onChange={handleChange}
                                            className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-lg focus:border-luxury-charcoal outline-none transition-colors"
                                            placeholder="0"
                                        />
                                    </div>
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Location / Address</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                                        <input
                                            type="text"
                                            name="locationText"
                                            required
                                            value={formData.locationText}
                                            onChange={handleChange}
                                            className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-lg focus:border-luxury-charcoal outline-none transition-colors"
                                            placeholder="Full address of the property"
                                        />
                                    </div>
                                </div>

                                <div className="md:col-span-2 mt-4">
                                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Description</label>
                                    <RichTextEditor
                                        value={formData.description}
                                        onChange={handleDescriptionChange}
                                        placeholder="Describe the luxury features, view, and lifestyle..."
                                    />
                                </div>
                            </div>
                        </div>

                        {/* SECTION 2: SPECIFICATIONS */}
                        <div className="p-8 md:p-10 space-y-8 bg-stone-50/50">
                            <h3 className="font-serif text-2xl text-luxury-charcoal flex items-center gap-3">
                                <Layout className="w-5 h-5 text-luxury-gold" /> Specifications
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Bedrooms</label>
                                    <input type="number" name="bedrooms" value={formData.bedrooms} onChange={handleChange} className="w-full p-3 bg-white border border-stone-200 rounded-lg" placeholder="0" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Bathrooms</label>
                                    <input type="number" name="bathrooms" value={formData.bathrooms} onChange={handleChange} className="w-full p-3 bg-white border border-stone-200 rounded-lg" placeholder="0" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Area (Sq. Ft)</label>
                                    <input type="number" name="area_sqft" value={formData.area_sqft} onChange={handleChange} className="w-full p-3 bg-white border border-stone-200 rounded-lg" placeholder="0" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Furnished</label>
                                    <select name="furnishing_status" value={formData.furnishing_status} onChange={handleChange} className="w-full p-3 bg-white border border-stone-200 rounded-lg">
                                        <option>Fully Furnished</option>
                                        <option>Semi-Furnished</option>
                                        <option>Unfurnished</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Floor No.</label>
                                    <input type="number" name="floor_number" value={formData.floor_number} onChange={handleChange} className="w-full p-3 bg-white border border-stone-200 rounded-lg" placeholder="0" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Total Floors</label>
                                    <input type="number" name="total_floors" value={formData.total_floors} onChange={handleChange} className="w-full p-3 bg-white border border-stone-200 rounded-lg" placeholder="0" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Year Built</label>
                                    <input type="number" name="year_built" value={formData.year_built} onChange={handleChange} className="w-full p-3 bg-white border border-stone-200 rounded-lg" placeholder="Year" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Possession</label>
                                    <input type="date" name="possession_date" value={formData.possession_date} onChange={handleChange} className="w-full p-3 bg-white border border-stone-200 rounded-lg" />
                                </div>
                            </div>
                        </div>

                        {/* SECTION 3: AMENITIES */}
                        <div className="p-8 md:p-10 space-y-8">
                            <h3 className="font-serif text-2xl text-luxury-charcoal flex items-center gap-3">
                                <Star className="w-5 h-5 text-luxury-gold" /> Luxury Amenities
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {AMENITIES_LIST.map((amenity) => (
                                    <button
                                        key={amenity}
                                        type="button"
                                        onClick={() => handleAmenityToggle(amenity)}
                                        className={`flex items-center gap-2 p-3 text-sm rounded-lg border transition-all
                                            ${formData.amenities.includes(amenity)
                                                ? 'bg-luxury-gold/10 border-luxury-gold text-luxury-charcoal font-semibold'
                                                : 'bg-white border-stone-200 text-stone-500 hover:border-stone-300'}`}
                                    >
                                        {formData.amenities.includes(amenity) ? <Check size={16} /> : <Plus size={16} />}
                                        {amenity}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* SECTION 4: NEARBY LANDMARKS */}
                        <div className="p-8 md:p-10 space-y-8 bg-stone-50/50">
                            <h3 className="font-serif text-2xl text-luxury-charcoal flex items-center gap-3">
                                <MapPin className="w-5 h-5 text-luxury-gold" /> Nearby Landmarks
                            </h3>
                            <div className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                                    <div className="md:col-span-2">
                                        <label className="text-xs font-bold text-stone-400">Name</label>
                                        <input type="text" placeholder="e.g. City International School" className="w-full p-2 border-b border-stone-200 outline-none"
                                            value={newLandmark.name} onChange={e => setNewLandmark({ ...newLandmark, name: e.target.value })} />
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold text-stone-400">Type</label>
                                        <select className="w-full p-2 border-b border-stone-200 outline-none bg-transparent"
                                            value={newLandmark.type} onChange={e => setNewLandmark({ ...newLandmark, type: e.target.value })}
                                        >
                                            {['School', 'Hospital', 'Mall', 'Metro', 'Airport', 'Restaurant', 'Corporate Hub'].map(t => <option key={t}>{t}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold text-stone-400">Distance</label>
                                        <input type="text" placeholder="e.g. 1.2 km" className="w-full p-2 border-b border-stone-200 outline-none"
                                            value={newLandmark.distance} onChange={e => setNewLandmark({ ...newLandmark, distance: e.target.value })} />
                                    </div>
                                    <button type="button" onClick={addLandmark} className="w-full py-2 bg-luxury-charcoal text-white rounded-md text-sm font-bold uppercase">Add</button>
                                </div>

                                {formData.landmarks.length > 0 && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                                        {formData.landmarks.map((lm, idx) => (
                                            <div key={idx} className="flex justify-between items-center bg-white p-3 rounded-lg border border-stone-200">
                                                <div>
                                                    <p className="font-medium text-luxury-charcoal">{lm.name}</p>
                                                    <p className="text-xs text-stone-500">{lm.type} • {lm.distance}</p>
                                                </div>
                                                <button type="button" onClick={() => removeLandmark(idx)} className="text-stone-400 hover:text-red-500"><X size={16} /></button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* SECTION 5: MEDIA GALLERY */}
                        <div className="p-8 md:p-10 space-y-8">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-serif text-2xl text-luxury-charcoal flex items-center gap-3">
                                        <ImageIcon className="w-5 h-5 text-luxury-gold" /> Premium Media
                                    </h3>
                                    <p className="text-sm text-stone-500 mt-1">Minimum 4 high-quality images required.</p>
                                </div>
                            </div>

                            <ImageUploader onUpload={handleImageUpload} uploading={uploading} />

                            {formData.images.length > 0 && (
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                                    {formData.images.map((url, idx) => (
                                        <div key={idx} className="group relative aspect-[4/3] bg-stone-100 rounded-lg overflow-hidden border border-stone-200">
                                            <img src={url} alt={`Property ${idx}`} className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                                <button type="button" onClick={() => setFeaturedImage(idx)} className="p-2 bg-white rounded-full hover:bg-luxury-gold hover:text-white" title="Set as Featured">
                                                    <Star size={16} className={idx === 0 ? "fill-luxury-gold text-luxury-gold" : ""} />
                                                </button>
                                                <button type="button" onClick={() => removeImage(idx)} className="p-2 bg-white rounded-full hover:bg-red-500 hover:text-white" title="Remove">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                            {idx === 0 && <span className="absolute top-2 left-2 bg-luxury-gold text-white text-[10px] uppercase font-bold px-2 py-1 rounded">Featured</span>}
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Video Walkthrough (URL)</label>
                                    <div className="relative">
                                        <Video className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                                        <input type="url" name="video_url" value={formData.video_url} onChange={handleChange} placeholder="YouTube/Vimeo link" className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-lg" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">360° Virtual Tour (URL)</label>
                                    <input type="url" name="virtual_tour_url" value={formData.virtual_tour_url} onChange={handleChange} placeholder="Embed URL" className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-lg" />
                                </div>
                            </div>
                        </div>

                        {/* SECTION 6: ACTIONS */}
                        <div className="p-8 md:p-10 bg-stone-900 flex flex-col md:flex-row justify-between items-center gap-6">
                            <div className="flex items-center gap-4 text-white/80">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" name="is_featured" checked={formData.is_featured} onChange={handleChange} className="w-5 h-5 accent-luxury-gold" />
                                    Mark as Featured Property
                                </label>
                            </div>
                            <div className="flex gap-4 w-full md:w-auto">
                                <button type="button" onClick={() => navigate('/admin/properties')} className="flex-1 md:flex-none px-6 py-3 bg-stone-800 text-white rounded-lg font-bold uppercase tracking-wider text-xs hover:bg-stone-700">Cancel</button>
                                <button
                                    type="submit"
                                    disabled={loading || uploading}
                                    className="flex-1 md:flex-none px-8 py-3 bg-luxury-gold text-luxury-charcoal rounded-lg font-bold uppercase tracking-wider text-xs hover:bg-white transition-colors"
                                >
                                    {loading ? 'Processing...' : 'Publish Listing'}
                                </button>
                            </div>
                        </div>

                    </form>
                </div>
            </main>
            <Footer />
        </div>
    );
}
