import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ShoppingBag, Search, Heart, Menu, X } from 'lucide-react'

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const location = useLocation()
    const isHome = location.pathname === '/'

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', handler)
        return () => window.removeEventListener('scroll', handler)
    }, [])

    const navLinks = [
        { label: 'Home', to: '/' },
        { label: 'Products', to: '/products' },
        { label: 'Collections', to: '/products' },
        { label: 'Sale', to: '/products' },
        { label: 'About', to: '/#about' },
        { label: 'Contact', to: '/#contact' },
    ]

    const base = isHome && !scrolled
        ? 'fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-transparent'
        : 'fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-cream-50 shadow-sm backdrop-blur-md'

    const textColor = isHome && !scrolled ? 'text-cream-800' : 'text-cream-950'
    const logoColor = isHome && !scrolled ? 'text-cream-950' : 'text-primary'
    const borderColor = isHome && !scrolled ? 'border-cream-900/10' : 'border-cream-200'

    return (
        <header className={base}>
            <div className={`border-b ${borderColor} transition-colors duration-500`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <Link to="/" className={`text-2xl font-bold tracking-[0.2em] uppercase ${logoColor} transition-colors duration-500`}>
                            Siarah
                        </Link>

                        {/* Desktop Nav */}
                        <nav className="hidden md:flex items-center gap-8">
                            {navLinks.map(link => (
                                <Link
                                    key={link.label}
                                    to={link.to.startsWith('/#') ? '/' : link.to}
                                    className={`text-xs font-semibold tracking-widest uppercase hover:text-primary transition-colors ${textColor}`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>

                        {/* Icons */}
                        <div className={`hidden md:flex items-center gap-5 ${textColor}`}>
                            <button className="hover:text-primary transition-colors" aria-label="Search">
                                <Search size={18} strokeWidth={1.5} />
                            </button>
                            <button className="hover:text-primary transition-colors" aria-label="Wishlist">
                                <Heart size={18} strokeWidth={1.5} />
                            </button>
                            <button className="relative hover:text-primary transition-colors" aria-label="Cart">
                                <ShoppingBag size={18} strokeWidth={1.5} />
                                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-cream-50 text-[10px] rounded-full flex items-center justify-center font-bold">3</span>
                            </button>
                        </div>

                        {/* Mobile menu button */}
                        <button
                            className={`md:hidden ${textColor} hover:opacity-70 transition-opacity`}
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Toggle menu"
                        >
                            {menuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div className="md:hidden bg-cream-50 border-t border-cream-100 py-6 px-6 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
                        {navLinks.map(link => (
                            <Link
                                key={link.label}
                                to={link.to.startsWith('/#') ? '/' : link.to}
                                className="text-xs font-semibold uppercase tracking-widest text-cream-950 hover:text-primary transition-colors"
                                onClick={() => setMenuOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <div className="flex gap-6 pt-4 text-cream-800 border-t border-cream-100">
                            <button aria-label="Search"><Search size={20} strokeWidth={1.5} /></button>
                            <button aria-label="Wishlist"><Heart size={20} strokeWidth={1.5} /></button>
                            <button className="relative" aria-label="Cart">
                                <ShoppingBag size={20} strokeWidth={1.5} />
                                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-cream-50 text-[10px] rounded-full flex items-center justify-center font-bold">3</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </header>
    )
}
