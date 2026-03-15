import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Star, Search, ChevronDown } from 'lucide-react'
import Footer from '../components/Footer'

const allProducts = [
    { id: 1, name: 'Slim Fit Chinos', price: 59.99, originalPrice: 80, rating: 4.8, reviews: 124, tag: 'Bestseller', category: 'Pants', color: 'Soft Sand', image: '/product_image/pant_1.jpg' },
    { id: 2, name: 'Classic Straight Fit', price: 49.99, originalPrice: 70, rating: 4.9, reviews: 87, tag: 'New Arrival', category: 'Pants', color: 'Midnight Blue', image: '/product_image/pant_2.jpg' },
    { id: 3, name: 'Tailored Wool Trousers', price: 129.99, originalPrice: 180, rating: 4.7, reviews: 203, tag: 'Premium', category: 'Pants', color: 'Charcoal', image: '/product_image/pant_3.jpg' },
    { id: 4, name: 'Modern Cargo Pants', price: 74.99, originalPrice: 110, rating: 4.6, reviews: 156, tag: 'Sale', category: 'Pants', color: 'Olive Green', image: '/product_image/product_1.jpeg' },
    { id: 5, name: 'Vintage Silk Shirt', price: 89.99, originalPrice: 120, rating: 4.8, reviews: 94, tag: 'Bestseller', category: 'Evening', color: 'Champagne', image: '/product_image/product_2.jpeg' },
    { id: 6, name: 'Velvet Evening Blazer', price: 159.99, originalPrice: 220, rating: 4.9, reviews: 67, tag: 'New Arrival', category: 'Evening', color: 'Deep Burgundy', image: '/product_image/product_3.jpeg' },
    { id: 7, name: 'Linen Summer Shorts', price: 64.99, originalPrice: null, rating: 4.7, reviews: 143, tag: 'Summer', category: 'Casual', color: 'Ivory', image: '/product_image/product_4.jpeg' },
    { id: 8, name: 'Cashmere Knit Sweater', price: 79.99, originalPrice: 110, rating: 4.6, reviews: 112, tag: 'Sale', category: 'Casual', color: 'Taupe', image: '/product_image/product_5.jpeg' },
]

const categories = ['All', 'Pants', 'Evening', 'Casual']
const sortOptions = ['Recommended', 'Low to High', 'High to Low', 'Best Rated']
const tagColors: Record<string, string> = {
    Bestseller: 'bg-primary text-white',
    'New Arrival': 'bg-cream-950 text-white',
    Summer: 'bg-[#d4af37] text-white',
    Sale: 'bg-rose-700 text-white',
    Office: 'bg-cream-600 text-white',
}

export default function ProductsPage() {
    const [activeCategory, setActiveCategory] = useState('All')
    const [sortBy, setSortBy] = useState('Recommended')
    const [search, setSearch] = useState('')
    const [wishlist, setWishlist] = useState<number[]>([])

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    const toggleWishlist = (id: number) => {
        setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
    }

    const filtered = allProducts
        .filter(p =>
            (activeCategory === 'All' || p.category === activeCategory) &&
            p.name.toLowerCase().includes(search.toLowerCase())
        )

    return (
        <div className="min-h-screen bg-cream-50">
            {/* Page Header */}
            <div className="bg-cream-950 pt-48 pb-24 px-4 text-center overflow-hidden relative">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-64 h-64 bg-primary rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
                </div>
                <div className="relative z-10">
                    <span className="text-primary text-xs font-bold tracking-[0.4em] uppercase mb-4 block">The Heritage</span>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-cream-50 font-serif italic">Our Collection</h1>
                    <p className="text-cream-200/60 text-lg max-w-xl mx-auto font-serif italic">Curating silhouettes that celebrate the essence of modern femininity.</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-20">
                {/* Toolbar */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-16">
                    {/* Search & Category */}
                    <div className="flex flex-col md:flex-row gap-6 flex-1">
                        <div className="relative max-w-md w-full">
                            <Search size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-cream-400" />
                            <input
                                type="text"
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="Search collection..."
                                className="w-full pl-12 pr-6 py-4 bg-white border border-cream-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm font-serif italic"
                            />
                        </div>
                        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeCategory === cat
                                        ? 'bg-cream-950 text-white shadow-lg'
                                        : 'bg-white text-cream-400 border border-cream-200 hover:border-cream-950'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Sorting */}
                    <div className="flex items-center gap-4">
                        <span className="text-[10px] font-black uppercase tracking-widest text-cream-400">Sort By</span>
                        <div className="relative min-w-[180px]">
                            <select
                                value={sortBy}
                                onChange={e => setSortBy(e.target.value)}
                                className="w-full appearance-none pl-6 pr-12 py-4 bg-white border border-cream-200 rounded-2xl text-[10px] font-black uppercase tracking-widest text-cream-950 focus:outline-none cursor-pointer shadow-sm hover:border-primary transition-colors"
                            >
                                {sortOptions.map(o => <option key={o}>{o}</option>)}
                            </select>
                            <ChevronDown size={14} className="absolute right-6 top-1/2 -translate-y-1/2 text-cream-400 pointer-events-none" />
                        </div>
                    </div>
                </div>

                {/* Grid */}
                {filtered.length === 0 ? (
                    <div className="text-center py-32">
                        <p className="text-cream-400 font-serif italic text-xl">No pieces matching your search were found.</p>
                        <button onClick={() => { setSearch(''); setActiveCategory('All') }} className="mt-8 text-primary font-black uppercase text-[10px] tracking-widest border-b border-primary/30 pb-1">Reset Filters</button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
                        {filtered.map(product => (
                            <div key={product.id} className="group">
                                {/* Image */}
                                <div className="relative aspect-[3/4.2] overflow-hidden rounded-[2rem] bg-cream-100 shadow-sm border border-cream-200/50 transition-all duration-500 group-hover:shadow-2xl mb-8">
                                    <Link to={`/product/${product.id}`}>
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                        />
                                    </Link>
                                    <span className={`absolute top-5 left-5 text-[9px] font-black px-4 py-2 rounded-full uppercase tracking-widest shadow-lg ${tagColors[product.tag] ?? 'bg-cream-400 text-white'}`}>{product.tag}</span>
                                    <button
                                        onClick={() => toggleWishlist(product.id)}
                                        className={`absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all ${wishlist.includes(product.id) ? 'bg-primary text-white' : 'bg-white/80 backdrop-blur-md text-cream-950 opacity-0 group-hover:opacity-100'}`}
                                    >
                                        <Heart size={16} fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} />
                                    </button>
                                </div>

                                {/* Info */}
                                <div className="px-2">
                                    <p className="text-[10px] text-cream-400 uppercase font-black tracking-[0.2em] mb-3">{product.color}</p>
                                    <Link to={`/product/${product.id}`}>
                                        <h3 className="font-bold text-cream-950 text-lg font-serif italic mb-3 group-hover:text-primary transition-colors">{product.name}</h3>
                                    </Link>
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="flex gap-0.5">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={10} fill={i < 4 ? "var(--color-primary)" : "none"} className={i < 4 ? "text-primary" : "text-cream-200"} />
                                            ))}
                                        </div>
                                        <span className="text-[10px] text-cream-300 font-bold uppercase tracking-widest">({product.reviews})</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-xl font-black text-cream-950 font-serif italic">${product.price}</span>
                                        {product.originalPrice && (
                                            <span className="text-sm text-cream-300 line-through font-sans">${product.originalPrice}</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <Footer />
        </div>
    )
}
