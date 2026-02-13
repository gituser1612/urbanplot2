import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, AlertCircle } from 'lucide-react';
import clsx from 'clsx';
import { useEffect } from 'react';

const Toast = ({ message, type = 'success', onClose, duration = 3000 }) => {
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
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className={clsx(
                "fixed top-24 right-6 z-[100] flex items-center gap-4 px-6 py-4 rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.4)] backdrop-blur-md border border-white/10 min-w-[300px] transition-all duration-500",
                type === 'success' && "bg-green-500/90 text-white",
                type === 'error' && "bg-red-500/90 text-white",
                type === 'premium' && "bg-[#0D0D0D]/90 text-white border-white/20"
            )}
        >
            <div className={clsx(
                "w-10 h-10 rounded-full flex items-center justify-center border",
                type === 'premium' ? "bg-white/10 border-white/20" : "bg-white/20 border-transparent"
            )}>
                {type === 'success' && <Check size={20} strokeWidth={2.5} />}
                {type === 'error' && <AlertCircle size={20} strokeWidth={2.5} />}
                {type === 'premium' && <Check size={20} className="text-white" strokeWidth={2.5} />}
            </div>

            <div className="flex-1">
                <p className={clsx(
                    "font-['Montserrat'] font-bold text-xs uppercase tracking-[0.2em]",
                    type === 'premium' ? "text-white" : "text-white"
                )}>
                    {type === 'premium' ? "Request Sent" : (type === 'success' ? "Success" : "Error")}
                </p>
                <p className={clsx(
                    "font-['Montserrat'] text-[10px] uppercase tracking-wide mt-1",
                    type === 'premium' ? "text-gray-400" : "opacity-90 font-sans"
                )}>
                    {message}
                </p>
            </div>

            <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors group"
            >
                <X size={16} className={clsx(
                    "transition-transform group-hover:rotate-90",
                    type === 'premium' ? "text-gray-500 group-hover:text-white" : "opacity-80"
                )} />
            </button>
        </motion.div>
    );
};

export default Toast;
