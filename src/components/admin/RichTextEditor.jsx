import React from 'react';

const RichTextEditor = ({ value, onChange, placeholder }) => {
    return (
        <div className="w-full">
            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full h-40 p-4 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg focus:ring-2 focus:ring-luxury-gold focus:border-transparent outline-none resize-none transition-all duration-300 text-text-light dark:text-text-dark placeholder-gray-400"
            />
        </div>
    );
};

export default RichTextEditor;
