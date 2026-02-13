import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';

export default function Subscription() {
    const plans = [
        {
            name: 'Basic',
            price: 'Free',
            features: ['View unlimited listings', 'Save up to 5 favorites', 'Standard support'],
            active: true
        },
        {
            name: 'Premium',
            price: '$29/mo',
            features: ['Everything in Basic', 'Unlimited favorites', 'Priority support', 'Virtual tours', 'Early access to new listings'],
            highlight: true
        },
        {
            name: 'Elite',
            price: '$99/mo',
            features: ['Everything in Premium', 'Dedicated agent', 'Private viewings', 'Legal assistance', 'Market analysis reports'],
            active: false
        }
    ];

    return (
        <div className="min-h-screen pt-24 pb-12 px-6">
            <div className="max-w-6xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-12"
                >
                    <h2 className="font-serif text-4xl md:text-5xl text-[#0D0D0D] mb-4">Upgrade Your Experience</h2>
                    <p className="text-[#0D0D0D]/60 text-lg max-w-2xl mx-auto">Unlock exclusive features and find your dream property faster with our premium plans.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative rounded-3xl p-8 border ${plan.highlight ? 'border-[#d4a574] bg-[#0D0D0D] text-white shadow-2xl scale-105 z-10' : 'border-[#0D0D0D]/10 bg-white text-[#0D0D0D]'} flex flex-col`}
                        >
                            {plan.highlight && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#d4a574] text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-1 shadow-lg">
                                    <Star size={12} fill="white" /> Most Popular
                                </div>
                            )}

                            <h3 className={`font-serif text-2xl mb-2 ${plan.highlight ? 'text-[#d4a574]' : ''}`}>{plan.name}</h3>
                            <div className="mb-6">
                                <span className="text-4xl font-bold">{plan.price}</span>
                            </div>

                            <div className="flex-1 space-y-4 mb-8 text-left">
                                {plan.features.map((feature, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <div className={`mt-1 p-0.5 rounded-full ${plan.highlight ? 'bg-[#d4a574] text-black' : 'bg-[#d4a574]/20 text-[#d4a574]'}`}>
                                            <Check size={10} strokeWidth={4} />
                                        </div>
                                        <span className={`text-sm ${plan.highlight ? 'text-white/80' : 'text-[#0D0D0D]/70'}`}>{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <button className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest text-xs transition-all ${plan.highlight
                                    ? 'bg-[#d4a574] text-black hover:bg-white hover:text-black'
                                    : plan.active
                                        ? 'bg-gray-100 text-gray-400 cursor-default'
                                        : 'btn-primary'
                                }`}>
                                {plan.active ? 'Current Plan' : 'Choose Plan'}
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
