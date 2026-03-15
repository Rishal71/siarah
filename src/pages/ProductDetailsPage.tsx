import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Heart, Star, ShoppingBag, ShieldCheck, Truck, RotateCcw, ChevronRight, Minus, Plus } from 'lucide-react'
import Footer from '../components/Footer'

// Mock product data (consolidated)
const allProducts = [
    { id: 1, name: 'Floral Midi Dress', price: 89.99, originalPrice: 120, rating: 4.8, reviews: 124, tag: 'Bestseller', colors: ['#E6D5C3', '#D4AF37', '#2D2926'], sizes: ['XS', 'S', 'M', 'L'], description: 'A beautiful floral midi dress crafted from breathable sustainable cotton. Perfect for garden parties and afternoon teas, featuring a delicate waist tie and elegant flutter sleeves.', image: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=800&q=80' },
    { id: 2, name: 'Silk Evening Gown', price: 159.99, originalPrice: 220, rating: 4.9, reviews: 87, tag: 'New Arrival', colors: ['#2D2926', '#C2B280', '#FFFFFF'], sizes: ['S', 'M', 'L'], description: 'Elevate your evening with this liquid silk gown. Designed for high-profile events, it features a draped neckline and a daring yet sophisticated side slit.', image: 'https://images.unsplash.com/photo-1566479691618-7c607a45a5e8?w=800&q=80' },
    { id: 3, name: 'Linen Sundress', price: 64.99, originalPrice: null, rating: 4.7, reviews: 203, tag: 'Summer Pick', colors: ['#FDFCF9', '#E6DEC9', '#D6CAAA'], sizes: ['XS', 'S', 'M', 'L', 'XL'], description: 'The ultimate summer companion. Our 100% organic linen sundress keeps you cool while looking effortlessly chic. Features adjustable straps and a relaxed A-line silhouette.', image: 'https://images.unsplash.com/photo-1496747492877-6e3e60f0c8ca?w=800&q=80' },
    { id: 4, name: 'Classic Wrap Dress', price: 79.99, originalPrice: 110, rating: 4.6, reviews: 156, tag: 'Sale', colors: ['#8D815A', '#57503A', '#2D2926'], sizes: ['S', 'M', 'L'], description: 'A timeless silhouette that flatters every figure. This classic wrap dress is made from wrinkle-resistant jersey, making it ideal for travel and long heritage office days.', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' },
]

export default function ProductDetailsPage() {
    const { id } = useParams()
    const product = allProducts.find(p => p.id === Number(id)) || allProducts[0]
    const [selectedSize, setSelectedSize] = useState(product.sizes[1])
    const [selectedColor, setSelectedColor] = useState(0)
    const [quantity, setQuantity] = useState(1)
    const [activeTab, setActiveTab] = useState('description')

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [id])

    if (!product) return <div className="min-h-screen flex items-center justify-center bg-cream-50">Loading...</div>

    return (
        <div className="min-h-screen bg-cream-50 pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Breadcrumbs */}
                <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-cream-400 mb-12">
                    <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                    <ChevronRight size={12} />
                    <Link to="/products" className="hover:text-primary transition-colors">Collection</Link>
                    <ChevronRight size={12} />
                    <span className="text-cream-950">{product.name}</span>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24">
                    {/* Visuals */}
                    <div className="space-y-6">
                        <div className="aspect-[3/4.5] rounded-[3rem] overflow-hidden bg-cream-100 border border-cream-200/50 shadow-sm relative group">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                            />
                            <button className="absolute top-8 right-8 p-4 bg-white/80 backdrop-blur-md rounded-full shadow-lg text-cream-950 hover:bg-primary hover:text-white transition-all">
                                <Heart size={20} strokeWidth={1.5} />
                            </button>
                            <span className="absolute bottom-8 left-8 px-6 py-2 bg-cream-950 text-white rounded-full text-[10px] font-black tracking-widest uppercase">
                                {product.tag}
                            </span>
                        </div>
                        {/* More images placeholder */}
                        <div className="grid grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-cream-200 cursor-pointer hover:opacity-80 transition-opacity border border-cream-200">
                                    <img src={product.image} className="w-full h-full object-cover grayscale opacity-50" alt="view" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Details */}
                    <div className="flex flex-col">
                        <div className="border-b border-cream-200 pb-8 mb-8">
                            <h1 className="text-4xl md:text-5xl font-bold text-cream-950 font-serif italic mb-4">{product.name}</h1>
                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={14} fill={i < 4 ? "var(--color-primary)" : "none"} className={i < 4 ? "text-primary" : "text-cream-300"} />
                                    ))}
                                    <span className="ml-2 text-xs font-bold text-cream-950 tracking-widest">{product.rating}</span>
                                </div>
                                <span className="text-[10px] text-cream-400 font-bold uppercase tracking-widest underline cursor-pointer">{product.reviews} customer reviews</span>
                            </div>
                        </div>

                        <div className="flex items-end gap-3 mb-10">
                            <span className="text-4xl font-black text-cream-950 tracking-tighter">${product.price}</span>
                            {product.originalPrice && (
                                <span className="text-xl text-cream-300 line-through font-medium mb-1">${product.originalPrice}</span>
                            )}
                        </div>

                        {/* Description */}
                        <p className="text-cream-800 text-lg leading-relaxed font-serif mb-12 opacity-80 italic">
                            {product.description}
                        </p>

                        {/* Variants */}
                        <div className="space-y-10 mb-12">
                            {/* Colors */}
                            <div>
                                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-cream-400 mb-4">Select Color</h3>
                                <div className="flex gap-4">
                                    {product.colors.map((color, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setSelectedColor(idx)}
                                            className={`w-10 h-10 rounded-full border-2 p-1 transition-all ${selectedColor === idx ? 'border-primary' : 'border-transparent'}`}
                                        >
                                            <div className="w-full h-full rounded-full" style={{ backgroundColor: color }} />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Sizes */}
                            <div>
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-cream-400">Select Size</h3>
                                    <button className="text-[9px] uppercase font-black text-primary tracking-widest border-b border-primary/20 pb-0.5">Size Guide</button>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    {product.sizes.map(size => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`px-8 py-3 rounded-xl border-2 text-xs font-bold transition-all ${selectedSize === size ? 'bg-cream-950 text-white border-cream-950' : 'bg-transparent text-cream-950 border-cream-200 hover:border-cream-950'}`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Quantity & Actions */}
                            <div className="flex flex-col sm:flex-row gap-4 pt-6">
                                <div className="flex items-center h-16 bg-white rounded-2xl border border-cream-200 px-2 shadow-sm">
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-4 hover:text-primary transition-colors cursor-pointer"><Minus size={16} /></button>
                                    <span className="flex-1 text-center font-bold text-cream-950 px-4 min-w-[3rem] text-sm">{quantity}</span>
                                    <button onClick={() => setQuantity(quantity + 1)} className="p-4 hover:text-primary transition-colors cursor-pointer"><Plus size={16} /></button>
                                </div>
                                <button className="flex-1 h-16 bg-primary text-white rounded-2xl flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-[0.3em] hover:bg-cream-950 transition-all shadow-xl hover:-translate-y-1 active:scale-95 group">
                                    <ShoppingBag size={20} className="group-hover:rotate-12 transition-transform" />
                                    Add to Bag
                                </button>
                            </div>
                        </div>

                        {/* Features */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 border-t border-cream-200">
                            {[
                                { icon: Truck, text: 'Free Express Shipping' },
                                { icon: RotateCcw, text: 'Easy 30-Day Returns' },
                                { icon: ShieldCheck, text: 'Sustainable Sourcing' },
                            ].map((f, i) => (
                                <div key={i} className="flex flex-col items-center text-center group">
                                    <div className="w-10 h-10 bg-cream-100 rounded-full flex items-center justify-center mb-3 group-hover:bg-primary transition-colors">
                                        <f.icon size={16} strokeWidth={1.5} className="text-cream-950 group-hover:text-white" />
                                    </div>
                                    <span className="text-[10px] font-bold text-cream-400 uppercase tracking-widest">{f.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Additional Content Tabs */}
                <div className="mt-32">
                    <div className="flex border-b border-cream-200 gap-12 overflow-x-auto scrollbar-hide">
                        {['description', 'details', 'shipping'].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`pb-6 text-[10px] font-black uppercase tracking-[0.4em] transition-all relative ${activeTab === tab ? 'text-cream-950' : 'text-cream-300'}`}
                            >
                                {tab}
                                {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full transition-all" />}
                            </button>
                        ))}
                    </div>
                    <div className="py-12 max-w-3xl">
                        {activeTab === 'description' && (
                            <div className="animate-in fade-in duration-500">
                                <h4 className="text-2xl font-serif italic text-cream-950 mb-6 font-bold">The Art of Design</h4>
                                <p className="text-cream-800 leading-relaxed font-serif opacity-80 mb-6 italic">
                                    Our {product.name} is a testament to timeless craftsmanship. Each petal, stitch, and fold is considered, ensuring a garment that not only looks exquisite but feels like a second skin.
                                </p>
                                <ul className="space-y-4">
                                    {['Hand-selected organic fabrics from northern mills', 'Artisan stitching with reinforced luxury thread', 'Exclusive prints designed by our London studio'].map((item, i) => (
                                        <li key={i} className="flex gap-4 items-center text-xs font-bold text-cream-600 uppercase tracking-widest font-sans">
                                            <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {activeTab === 'details' && (
                            <div className="animate-in fade-in duration-500 text-sm font-serif text-cream-800 space-y-4 opacity-80 italic">
                                <p>Material: 100% Organic Cotton Poplin</p>
                                <p>Care: Dry Clean Only</p>
                                <p>Origin: Sustainably made in our studio in Italy</p>
                                <p>Weight: Lightweight / 180gsm</p>
                            </div>
                        )}
                        {activeTab === 'shipping' && (
                            <div className="animate-in fade-in duration-500 text-sm font-serif text-cream-800 opacity-80 italic">
                                <p>We offer global express shipping. Most orders arrive within 3-5 business days. Taxes and duties are calculated at checkout based on your delivery destination.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}
