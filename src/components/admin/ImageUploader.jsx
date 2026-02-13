import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

const ImageUploader = ({ onUpload, uploading }) => {
    const onDrop = useCallback((acceptedFiles) => {
        if (acceptedFiles?.length > 0) {
            onUpload(acceptedFiles); // Handle multi-file upload in parent
        }
    }, [onUpload]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.jpeg', '.jpg', '.png', '.webp']
        },
        maxSize: 5242880, // 5MB
    });

    return (
        <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
                ${isDragActive ? 'border-luxury-gold bg-luxury-gold/5' : 'border-gray-300 hover:border-luxury-gold'}
            `}
        >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center justify-center gap-2">
                <Upload className={`w-8 h-8 ${isDragActive ? 'text-luxury-gold' : 'text-gray-400'}`} />
                {uploading ? (
                    <p className="text-sm text-gray-500">Uploading...</p>
                ) : (
                    <>
                        <p className="text-sm font-medium text-gray-700">
                            {isDragActive ? "Drop images here" : "Drag & drop images here, or click to select"}
                        </p>
                        <p className="text-xs text-gray-400">
                            Supports JPG, PNG, WebP (Max 5MB)
                        </p>
                    </>
                )}
            </div>
        </div>
    );
};

export default ImageUploader;
