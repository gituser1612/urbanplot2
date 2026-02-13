import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import clsx from 'clsx';
import Toast from './Toast';

export default function ContactModal({ isOpen, onClose }) {
    const [showToast, setShowToast] = useState(false);

    // Prevent body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setShowToast(true);
        setTimeout(() => {
            setShowToast(false);
            onClose();
        }, 3000);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm"
                    />

                    {/* Modal Panel - Slide from Right */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: "spring", damping: 30, stiffness: 300 }}
                        className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-md bg-white shadow-2xl flex flex-col h-full"
                    >
                        {/* Toast Notification */}
                        <AnimatePresence>
                            {showToast && (
                                <Toast
                                    message="We will be in touch shortly."
                                    type="premium"
                                    onClose={() => setShowToast(false)}
                                    duration={3000}
                                />
                            )}
                        </AnimatePresence>

                        {/* Header */}
                        <div className="flex items-center justify-between p-8 md:p-12 border-b border-gray-100">
                            <div>
                                <h2 className="font-['Montserrat'] font-light text-3xl uppercase tracking-[0.1em] text-black">
                                    Inquire
                                </h2>
                                <p className="font-['Montserrat'] text-[10px] uppercase tracking-[0.2em] text-gray-400 mt-2">
                                    Start your journey
                                </p>
                            </div>
                            <button
                                onClick={onClose}
                                className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors group"
                            >
                                <X strokeWidth={1} size={24} className="text-black group-hover:rotate-90 transition-transform duration-500" />
                            </button>
                        </div>

                        {/* Form Content */}
                        <div className="flex-1 overflow-y-auto p-8 md:p-12">
                            <form className="space-y-12" onSubmit={handleSubmit}>
                                <div className="space-y-8">
                                    <InputGroup label="Name" type="text" placeholder="Jane Doe" required />
                                    <InputGroup label="Email" type="email" placeholder="jane@example.com" required />
                                    <InputGroup label="Mobile (Optional)" type="tel" placeholder="+1 (555) 000-0000" />

                                    <div className="space-y-4">
                                        <label className="block font-['Montserrat'] text-[10px] font-bold uppercase tracking-[0.2em] text-black">
                                            Message
                                        </label>
                                        <textarea
                                            rows="4"
                                            placeholder="I am interested in..."
                                            className="w-full border-b border-gray-200 py-2 font-['Montserrat'] text-sm focus:outline-none focus:border-black transition-colors resize-none placeholder-gray-300"
                                        ></textarea>
                                    </div>
                                </div>

                                <button type="submit" className="w-full bg-black text-white h-14 flex items-center justify-center gap-3 group hover:bg-[#EAB308] transition-colors duration-500">
                                    <span className="font-['Montserrat'] font-bold text-xs uppercase tracking-[0.2em]">Send Inquiry</span>
                                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </form>

                            <div className="mt-12 pt-12 border-t border-gray-100 text-center space-y-2">
                                <p className="font-['Montserrat'] text-[10px] uppercase tracking-[0.2em] text-gray-400">
                                    Or contact us directly
                                </p>
                                <a href="mailto:concierge@urbanplot.com" className="block font-['Montserrat'] font-medium text-sm text-black hover:text-[#EAB308] transition-colors">
                                    concierge@urbanplot.com
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

const InputGroup = ({ label, type, placeholder, required }) => (
    <div className="space-y-4">
        <label className="block font-['Montserrat'] text-[10px] font-bold uppercase tracking-[0.2em] text-black">
            {label} {required && <span className="text-[#EAB308]">*</span>}
        </label>
        <input
            type={type}
            placeholder={placeholder}
            className="w-full border-b border-gray-200 py-2 font-['Montserrat'] text-sm focus:outline-none focus:border-black transition-colors placeholder-gray-300 bg-transparent"
        />
    </div>
);
