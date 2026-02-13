import { useState, useCallback } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { useDropzone } from 'react-dropzone';

export default function ImageUpload({ images = [], onChange, maxFiles = 10, minFiles = 4 }) {
    const onDrop = useCallback(acceptedFiles => {
        // Convert files to object URLs for preview (since we don't have a backend)
        const newImages = acceptedFiles.map(file => Object.assign(file, {
            preview: URL.createObjectURL(file)
        }));

        // In a real app, you would upload these files here. 
        // For this demo, we'll store the Preview URL as the "image source".
        const updatedImages = [...images, ...newImages];
        onChange(updatedImages);
    }, [images, onChange]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.jpeg', '.jpg', '.png', '.webp']
        },
        maxFiles
    });

    const removeImage = (index) => {
        const updated = images.filter((_, i) => i !== index);
        onChange(updated);
    };

    return (
        <div className="space-y-4">
            <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${isDragActive ? 'border-[#d4a574] bg-[#d4a574]/5' : 'border-[#0D0D0D]/10 hover:border-[#d4a574]/50'
                    }`}
            >
                <input {...getInputProps()} />
                <div className="flex flex-col items-center gap-2 text-[#0D0D0D]/60">
                    <div className="w-12 h-12 rounded-full bg-[#0D0D0D]/5 flex items-center justify-center mb-2">
                        <Upload size={24} />
                    </div>
                    {isDragActive ? (
                        <p className="font-medium text-[#d4a574]">Drop the files here ...</p>
                    ) : (
                        <>
                            <p className="font-medium text-[#0D0D0D]">Drag & drop images here, or click to select</p>
                            <p className="text-xs">Supports JPG, PNG, WEBP (Min {minFiles} required)</p>
                        </>
                    )}
                </div>
            </div>

            {/* Preview Grid */}
            {images.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {images.map((file, index) => (
                        <div key={index} className="relative group aspect-square rounded-lg overflow-hidden border border-[#0D0D0D]/10 bg-white">
                            <img
                                src={file.preview || file} // Handle both File objects (preview) and string URLs (existing data)
                                alt={`Preview ${index}`}
                                className="w-full h-full object-cover"
                            />
                            <button
                                type="button"
                                onClick={() => removeImage(index)}
                                className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-md text-red-500 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50"
                            >
                                <X size={16} />
                            </button>
                            {index === 0 && (
                                <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[10px] uppercase font-bold text-center py-1">
                                    Cover Image
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
