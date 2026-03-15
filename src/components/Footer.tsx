import { Link } from 'react-router-dom'
import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react'

export default function Footer() {
    return (
        <footer className="bg-cream-950 text-cream-400 font-sans font-light">
            <div className="max-w-[1500px] mx-auto px-6 lg:px-24 py-24">
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-16 mb-24">
                    {/* Brand */}
                    <div className="col-span-2">
                        <Link to="/" className="text-3xl font-serif tracking-[0.2em] uppercase text-cream-50" style={{ fontWeight: 300 }}>Siarah</Link>
                        <p className="mt-8 text-sm leading-relaxed text-cream-500 max-w-sm">
                            Premium women's dresses crafted for the modern, confident woman. Elegance without compromise.
                        </p>
                        <div className="flex gap-4 mt-10">
                            {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                                <button key={i} className="w-10 h-10 border border-cream-800 flex items-center justify-center text-cream-400 hover:text-cream-50 hover:border-primary hover:bg-primary/10 transition-all duration-300">
                                    <Icon size={16} strokeWidth={1} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Shop */}
                    <div>
                        <h4 className="text-cream-50 font-sans mb-8 text-[10px] uppercase tracking-[0.2em]">Shop</h4>
                        <ul className="flex flex-col gap-4 text-sm">
                            {['New Arrivals', 'Bestsellers', 'Evening Gowns', 'Casual Dresses', 'Office Wear', 'Sale'].map(item => (
                                <li key={item}>
                                    <Link to="/products" className="hover:text-primary transition-colors duration-300">{item}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Help */}
                    <div>
                        <h4 className="text-cream-50 font-sans mb-8 text-[10px] uppercase tracking-[0.2em]">Help</h4>
                        <ul className="flex flex-col gap-4 text-sm">
                            {['Size Guide', 'Shipping Policy', 'Return Policy', 'Track Order', 'FAQs', 'Contact Us'].map(item => (
                                <li key={item}>
                                    <Link to="/#contact" className="hover:text-primary transition-colors duration-300">{item}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-cream-50 font-sans mb-8 text-[10px] uppercase tracking-[0.2em]">Company</h4>
                        <ul className="flex flex-col gap-4 text-sm">
                            {['About Us', 'Our Story', 'Careers', 'Press', 'Sustainability', 'Affiliates'].map(item => (
                                <li key={item}>
                                    <Link to="/#about" className="hover:text-primary transition-colors duration-300">{item}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Payment & Bottom */}
                <div className="border-t border-cream-900 pt-10 flex flex-col lg:flex-row items-center justify-between gap-6 text-[10px] uppercase tracking-[0.2em]">
                    <span>© {new Date().getFullYear()} Siarah. All rights reserved.</span>
                    <div className="flex items-center gap-3">
                        {/* Payment icons placeholder styles */}
                        {['Visa', 'MC', 'Apple Pay', 'PayPal'].map(p => (
                            <span key={p} className="border border-cream-800 px-3 py-1.5 text-[9px] text-cream-500">{p}</span>
                        ))}
                    </div>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-primary transition-colors duration-300">Privacy Policy</a>
                        <a href="#" className="hover:text-primary transition-colors duration-300">Terms of Use</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

