import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-black text-white pt-32 pb-12 border-t border-white/10">
            <div className="max-w-[1600px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">

                {/* Brand Section */}
                <div className="md:col-span-4 space-y-8">
                    <Link to="/" className="block">
                        <div className="flex items-center gap-3 mb-6 group">
                            <div className="w-10 h-10 border border-white/20 transform rotate-45 flex items-center justify-center group-hover:border-white transition-colors duration-500">
                                <div className="w-5 h-5 bg-white/10 group-hover:bg-white/90 transition-colors duration-500" />
                            </div>
                            <span className="font-['Montserrat'] font-bold text-3xl tracking-[0.25em] uppercase text-white">UrbanPlot</span>
                        </div>
                    </Link>
                    <p className="text-zinc-500 font-['Montserrat'] text-xs leading-loose tracking-wide max-w-sm uppercase">
                        Curating exceptional properties for the world's most discerning clientele. Where architecture meets legacy.
                    </p>
                </div>

                {/* Navigation Links */}
                <div className="md:col-span-2 md:col-start-6">
                    <h4 className="font-['Montserrat'] font-bold text-white uppercase tracking-[0.2em] text-xs mb-8">Collection</h4>
                    <ul className="space-y-4">
                        {['Buy Property', 'Sell Property', 'Rent', 'Private Sales'].map((item) => (
                            <li key={item}>
                                <Link to="/" className="font-['Montserrat'] text-[10px] uppercase tracking-[0.2em] text-zinc-500 hover:text-white transition-all duration-300 hover:tracking-[0.25em] block">
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="md:col-span-2">
                    <h4 className="font-['Montserrat'] font-bold text-white uppercase tracking-[0.2em] text-xs mb-8">Company</h4>
                    <ul className="space-y-4">
                        {['About Us', 'Agents', 'Journal', 'Contact'].map((item) => (
                            <li key={item}>
                                <Link to="/" className="font-['Montserrat'] text-[10px] uppercase tracking-[0.2em] text-zinc-500 hover:text-white transition-all duration-300 hover:tracking-[0.25em] block">
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Newsletter / Private Access */}
                <div className="md:col-span-3">
                    <h4 className="font-['Montserrat'] font-bold text-white uppercase tracking-[0.2em] text-xs mb-8">Private Access</h4>
                    <p className="text-zinc-500 font-['Montserrat'] text-[10px] uppercase tracking-wide mb-6">
                        Join our exclusive list for off-market opportunities.
                    </p>
                    <div className="relative group">
                        <input
                            type="email"
                            placeholder="EMAIL ADDRESS"
                            className="w-full bg-transparent border-b border-white/20 py-4 font-['Montserrat'] text-xs tracking-widest text-white placeholder-zinc-700 focus:outline-none focus:border-white transition-colors uppercase"
                        />
                        <button className="absolute right-0 top-1/2 -translate-y-1/2 text-white/50 group-hover:text-white transition-colors">
                            <ArrowRight size={16} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-white/5 pt-12">
                <p className="text-zinc-600 text-[10px] uppercase tracking-[0.2em] font-['Montserrat']">
                    © 2026 UrbanPlot Estates.
                </p>
                <div className="flex gap-8">
                    {['Privacy Policy', 'Terms of Service', 'Sitemap'].map((item) => (
                        <Link key={item} to="/" className="text-zinc-600 hover:text-zinc-400 text-[10px] uppercase tracking-[0.2em] font-['Montserrat'] transition-colors">
                            {item}
                        </Link>
                    ))}
                </div>
            </div>
        </footer>
    );
}
