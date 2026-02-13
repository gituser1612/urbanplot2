import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const TESTIMONIALS = [
    {
        id: 1,
        name: "Eleanor P.",
        role: "Architecture Critic",
        text: "UrbanPlot curated a collection that wasn't just housing, but art. I found a penthouse that speaks to my soul.",
        location: "New York",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "James Sterling",
        role: "Tech Entrepreneur",
        text: "Efficiency and elegance. The process was as seamless as the glass walls of my new Malibu estate.",
        location: "California",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Sophia V.",
        role: "Interior Designer",
        text: "I see potential in spaces, but UrbanPlot showed me perfection. The attention to detail is unmatched.",
        location: "London",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Michael Chen",
        role: "Investment Banker",
        text: "A truly premium experience. They understood that my time is as valuable as the property I was buying.",
        location: "Hong Kong",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "Isabella R.",
        role: "Gallery Owner",
        text: "The aesthetics of the platform matched the quality of the homes. Finding my sanctuary was a joy.",
        location: "Paris",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop"
    }
];

const TestimonialCard = ({ data, index }) => (
    <motion.div
        className="w-[350px] md:w-[450px] flex-shrink-0 mr-16"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: index * 0.2, ease: "easeOut" }}
        viewport={{ once: true }}
    >
        <div className="mb-8">
            <Quote className="text-[#EAB308] w-8 h-8 mb-6 transform rotate-180" strokeWidth={1} />
            <p className="font-['Montserrat'] text-xl md:text-2xl font-light leading-relaxed text-[#0D0D0D]">
                "{data.text}"
            </p>
        </div>

        <div className="flex items-center gap-4">
            <div className="w-12 h-12 overflow-hidden bg-gray-100">
                <img
                    src={data.image}
                    alt={data.name}
                    className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500"
                />
            </div>
            <div>
                <h4 className="font-['Montserrat'] font-bold text-xs uppercase tracking-[0.2em] text-[#0D0D0D] mb-1">
                    {data.name}
                </h4>
                <p className="font-['Montserrat'] text-[10px] text-gray-500 uppercase tracking-widest">
                    {data.role}, {data.location}
                </p>
            </div>
        </div>
    </motion.div>
);

export default function Testimonials() {
    return (
        <section className="py-32 bg-[#F5F5F7] overflow-hidden select-none">
            <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                <div className="flex items-end justify-between mb-24">
                    <h2 className="font-['Montserrat'] font-light text-3xl md:text-5xl uppercase tracking-[0.1em] text-[#0D0D0D]">
                        Client Stories
                    </h2>
                    <div className="hidden md:block w-32 h-px bg-[#0D0D0D]/20" />
                </div>

                {/* Moving Testimonials Animation */}
                <div className="relative overflow-hidden group">
                    {/* Gradient Masks */}
                    <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#F5F5F7] to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#F5F5F7] to-transparent z-10 pointer-events-none" />

                    <div className="flex gap-8 animate-marquee-reverse hover:pause-animation w-max">
                        {/* Triple the items to ensure smooth infinite loop coverage */}
                        {[...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS].map((item, idx) => (
                            <TestimonialCard key={`${item.id}-${idx}`} data={item} index={idx} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
