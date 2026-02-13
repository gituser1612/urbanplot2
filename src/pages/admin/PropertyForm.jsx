import { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Save, ArrowLeft, Loader2, X, Upload } from 'lucide-react';
import { useProperties } from '../../contexts/PropertyContext';
import { useToast } from '../../contexts/ToastContext';
import { compressImage } from '../../utils/compressImage';
import clsx from 'clsx';

export default function PropertyForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addProperty, updateProperty, properties } = useProperties();
    const { showToast } = useToast();
    const isEditMode = !!id;

    const { register, handleSubmit, control, formState: { errors, isSubmitting }, reset, watch } = useForm({
        defaultValues: {
            images: [],
            amenities: [],
            show_contact: true,
            status: 'approved'
        }
    });

    const watchedImages = watch('images');

    useEffect(() => {
        if (isEditMode) {
            const property = properties.find(p => p.id === id);
            if (property) {
                reset({
                    ...property,
                    price: property.price.replace(/[^0-9]/g, ''),
                    amenities: property.amenities || []
                });
            } else {
                showToast('Property not found', 'error');
                navigate('/admin/properties');
            }
        }
    }, [id, isEditMode, properties, reset, navigate, showToast]);

    const onSubmit = async (data) => {
        try {
            if (data.images.length < 4) {
                showToast('Please upload at least 4 images', 'error');
                return;
            }

            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            const processedImages = await Promise.all(
                data.images.map(async (file) => {
                    if (typeof file === "string") return file;
                    try {
                        return await compressImage(file);
                    } catch (err) {
                        console.error("Image compression failed", err);
                        return null;
                    }
                })
            );

            const validImages = processedImages.filter(Boolean);

            if (validImages.length < 4) {
                showToast('Failed to process some images. Please try again.', 'error');
                return;
            }

            const formattedData = {
                ...data,
                images: validImages,
                price: `$${parseInt(data.price).toLocaleString()}`,
                beds: parseInt(data.beds),
                baths: parseInt(data.baths),
                sqft: parseInt(data.sqft),
                status: 'approved'
            };

            if (isEditMode) {
                updateProperty(id, formattedData);
                showToast('Property updated successfully', 'success');
            } else {
                addProperty(formattedData);
                showToast('Property created and published successfully!', 'success');
            }

            navigate('/admin/properties');
        } catch (error) {
            showToast('Failed to save property. Please try again.', 'error');
            console.error(error);
        }
    };

    const amenityOptions = [
        'Swimming Pool', 'Gym', 'Parking', 'Security', 'Balcony',
        'Garden', 'Air Conditioning', 'Clubhouse', 'Play Area', 'Power Backup'
    ];

    const landmarkOptions = [
        'School', 'Mall', 'Railway Station', 'Airport', 'Hospital', 'Market'
    ];

    return (
        <div className="bg-white min-h-screen">
            <div className="max-w-4xl mx-auto pb-24 px-6 md:px-0 font-sans text-black">
                {/* Header */}
                <div className="flex items-center justify-between mb-16 pt-8">
                    <button
                        onClick={() => navigate('/admin/properties')}
                        className="group flex items-center gap-3 text-black hover:text-black transition-colors uppercase tracking-[0.2em] text-xs font-bold"
                    >
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                        Back
                    </button>
                    <h1 className="font-['Montserrat'] font-light text-2xl uppercase tracking-[0.2em]">
                        {isEditMode ? 'Edit Listing' : 'New Listing'}
                    </h1>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-16">

                    {/* Visuals Section */}
                    <section>
                        <Label>Property Visuals</Label>
                        <p className="text-black text-sm mb-8">Upload at least 4 high-quality images.</p>

                        <Controller
                            name="images"
                            control={control}
                            rules={{ required: true }}
                            render={({ field: { onChange, value } }) => (
                                <div className="space-y-6">
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        {value.map((img, index) => (
                                            <div key={index} className="relative aspect-[3/4] bg-gray-50 group">
                                                <img
                                                    src={typeof img === 'string' ? img : URL.createObjectURL(img)}
                                                    alt={`Preview ${index}`}
                                                    className="w-full h-full object-cover"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => onChange(value.filter((_, i) => i !== index))}
                                                    className="absolute top-2 right-2 p-1.5 bg-white text-black hover:bg-black hover:text-white transition-colors"
                                                >
                                                    <X size={14} />
                                                </button>
                                            </div>
                                        ))}
                                        <label className="aspect-[3/4] border border-dashed border-black hover:border-black transition-colors flex flex-col items-center justify-center cursor-pointer group">
                                            <Upload size={24} className="text-black group-hover:text-black mb-2 transition-colors" />
                                            <span className="text-[10px] uppercase tracking-widest font-bold text-black group-hover:text-black text-center px-4">Upload Images</span>
                                            <input
                                                type="file"
                                                multiple
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(e) => {
                                                    const files = Array.from(e.target.files);
                                                    onChange([...(value || []), ...files]);
                                                }}
                                            />
                                        </label>
                                    </div>
                                </div>
                            )}
                        />
                    </section>

                    <div className="h-px w-full bg-black/5" />

                    {/* Primary Info */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                        <Input
                            label="Property Title"
                            name="title"
                            register={register}
                            validation={{ required: 'Required' }}
                            placeholder="E.G. SUNSET BOULEVARD ESTATE"
                            error={errors.title}
                        />
                        <div className="grid grid-cols-2 gap-6">
                            <Select
                                label="Listing Type"
                                name="listing_type"
                                register={register}
                                validation={{ required: 'Required' }}
                                error={errors.listing_type}
                                options={[
                                    { value: 'buy', label: 'FOR SALE' },
                                    { value: 'rent', label: 'FOR RENT' }
                                ]}
                            />
                            <Select
                                label="Property Type"
                                name="type"
                                register={register}
                                validation={{ required: 'Required' }}
                                error={errors.type}
                                options={[
                                    { value: 'Villa', label: 'VILLA' },
                                    { value: 'Apartment', label: 'APARTMENT' },
                                    { value: 'Penthouse', label: 'PENTHOUSE' },
                                    { value: 'Bungalow', label: 'BUNGALOW' },
                                    { value: 'Plot', label: 'PLOT' }
                                ]}
                            />
                        </div>

                        <Input
                            label="Location / Address"
                            name="location"
                            register={register}
                            validation={{ required: 'Required' }}
                            error={errors.location}
                            placeholder="E.G. 123 PALM SPRINGS, CA"
                            className="md:col-span-2"
                        />
                    </section>

                    <div className="h-px w-full bg-black/5" />

                    {/* Specifications */}
                    <section>
                        <Label className="mb-8 block">Specifications</Label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-10">
                            <Input
                                label="Price (USD)"
                                name="price"
                                type="number"
                                register={register}
                                validation={{ required: 'Required' }}
                                error={errors.price}
                                placeholder="0.00"
                            />
                            <Input
                                label="Area (Sq Ft)"
                                name="sqft"
                                type="number"
                                register={register}
                                validation={{ required: 'Required' }}
                                error={errors.sqft}
                                placeholder="0"
                            />
                            <Input
                                label="Deposit (Optional)"
                                name="deposit"
                                type="number"
                                register={register}
                                placeholder="0.00"
                            />
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-10">
                            <Input label="Bedrooms" name="beds" type="number" register={register} placeholder="0" />
                            <Input label="Bathrooms" name="baths" type="number" register={register} placeholder="0" />
                            <Input label="Floor No." name="floor_number" type="number" register={register} placeholder="0" />
                            <Input label="Total Floors" name="total_floors" type="number" register={register} placeholder="0" />
                        </div>
                    </section>

                    <div className="h-px w-full bg-black/5" />

                    {/* Details */}
                    <section>
                        <Label className="mb-2 block">Description</Label>
                        <textarea
                            {...register('description', { required: 'Required' })}
                            rows="6"
                            className="w-full border-b border-black py-4 focus:outline-none focus:border-black transition-colors bg-transparent placeholder-black resize-none font-light leading-relaxed text-black"
                            placeholder="Provide a detailed description of the property features, surroundings, and unique selling points..."
                        ></textarea>
                        {errors.description && <ErrorMessage>{errors.description.message}</ErrorMessage>}
                    </section>

                    <section>
                        <Label className="mb-6 block">Amenities</Label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <Controller
                                name="amenities"
                                control={control}
                                render={({ field }) => (
                                    <>
                                        {amenityOptions.map(amenity => (
                                            <label key={amenity} className="flex items-center gap-3 cursor-pointer group">
                                                <div className={`w-4 h-4 border transition-colors flex items-center justify-center ${field.value?.includes(amenity) ? 'bg-black border-black' : 'border-black group-hover:border-black'}`}>
                                                    {field.value?.includes(amenity) && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                                                </div>
                                                <input
                                                    type="checkbox"
                                                    className="hidden"
                                                    value={amenity}
                                                    checked={field.value?.includes(amenity)}
                                                    onChange={(e) => {
                                                        const newValue = e.target.checked
                                                            ? [...(field.value || []), amenity]
                                                            : field.value?.filter(v => v !== amenity);
                                                        field.onChange(newValue);
                                                    }}
                                                />
                                                <span className={`text-xs uppercase tracking-wider ${field.value?.includes(amenity) ? 'text-black font-bold' : 'text-black group-hover:text-black'}`}>{amenity}</span>
                                            </label>
                                        ))}
                                    </>
                                )}
                            />
                        </div>
                    </section>

                    {/* Submit */}
                    <div className="pt-8 flex items-center justify-end gap-6">
                        <button
                            type="button"
                            onClick={() => navigate('/admin/properties')}
                            className="text-xs uppercase tracking-widest font-bold text-black hover:text-black transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="bg-black text-white px-12 py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#d4a574] hover:text-black transition-all disabled:opacity-50 disabled:cursor-not-allowed min-w-[200px] flex justify-center"
                        >
                            {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : (isEditMode ? 'Save Changes' : 'Publish Listing')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

// Styled Components
const Label = ({ children, className }) => (
    <h3 className={clsx("text-xs font-bold uppercase tracking-[0.2em] text-black", className)}>
        {children}
    </h3>
);

const ErrorMessage = ({ children }) => (
    <span className="text-red-500 text-[10px] uppercase tracking-wider font-medium mt-1 block">
        {children}
    </span>
);

function Input({ label, name, register, validation, error, type = "text", placeholder, className }) {
    return (
        <div className={clsx("space-y-4", className)}>
            <label className="text-xs font-bold uppercase tracking-[0.2em] text-black block">{label}</label>
            <div>
                <input
                    type={type}
                    {...register(name, validation)}
                    className="w-full border-b border-black py-2 focus:outline-none focus:border-black transition-colors bg-transparent placeholder-black text-sm font-medium text-black"
                    placeholder={placeholder}
                />
                {error && <ErrorMessage>{error.message}</ErrorMessage>}
            </div>
        </div>
    );
}

function Select({ label, name, register, validation, error, options }) {
    return (
        <div className="space-y-4">
            <label className="text-xs font-bold uppercase tracking-[0.2em] text-black block">{label}</label>
            <div className="relative">
                <select
                    {...register(name, validation)}
                    className="w-full border-b border-black py-2 focus:outline-none focus:border-black transition-colors bg-transparent text-sm font-medium appearance-none cursor-pointer rounded-none text-black"
                >
                    <option value="" className="text-black">Select...</option>
                    {options.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-black">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </div>
                {error && <ErrorMessage>{error.message}</ErrorMessage>}
            </div>
        </div>
    );
}
