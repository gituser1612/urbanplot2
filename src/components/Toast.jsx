import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, AlertCircle } from 'lucide-react';
import clsx from 'clsx';
import { useEffect } from 'react';

const Toast = ({ message, type = 'success', onClose, duration = 3000, title }) => {
    useEffect(() => {
        if (duration) {
            const timer = setTimeout(() => {
                onClose();
            }, duration);
            return () => clearTimeout(timer);
        }
    }, [duration, onClose]);

    return (
        <motion.div
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -50, x: '-50%' }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={clsx(
                "fixed top-6 left-1/2 z-[100] flex items-center gap-4 px-6 py-4 rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.4)] backdrop-blur-md border border-white/10 min-w-[300px] max-w-[90vw]",
                "bg-[#0D0D0D]/95 text-white"
            )}
        >
            <div className={clsx(
                "w-10 h-10 rounded-full flex items-center justify-center border bg-white/10 border-white/20",
                type === 'success' && "text-green-400",
                type === 'error' && "text-red-400",
                type === 'premium' && "text-luxury-gold"
            )}>
                {type === 'success' && <Check size={20} strokeWidth={2.5} />}
                {type === 'error' && <AlertCircle size={20} strokeWidth={2.5} />}
                {type === 'premium' && <Check size={20} strokeWidth={2.5} />}
            </div>

            <div className="flex-1">
                <p className="font-['Montserrat'] font-bold text-xs uppercase tracking-[0.2em] text-white">
                    {title || (type === 'premium' ? "Notification" : (type === 'success' ? "" : "Error"))}
                </p>
                <p className="font-['Montserrat'] text-[10px] uppercase tracking-wide mt-1 text-gray-400">
                    {message}
                </p>
            </div>

            <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors group"
            >
                <X size={16} className="text-gray-500 group-hover:text-white transition-transform group-hover:rotate-90" />
            </button>
        </motion.div>
    );
};

export default Toast;
