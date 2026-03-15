import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Star, ShoppingBag, ArrowRight } from 'lucide-react'

const featuredProducts = [
    {
        id: 1,
        name: 'Floral Midi Dress',
        price: 89.99,
        originalPrice: 120,
        rating: 4.8,
        reviews: 124,
        tag: 'Bestseller',
        colors: ['#E6D5C3', '#D4AF37', '#2D2926'],
        sizes: ['XS', 'S', 'M', 'L'],
        image: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=800&q=80',
    },
    {
        id: 2,
        name: 'Silk Evening Gown',
        price: 159.99,
        originalPrice: 220,
        rating: 4.9,
        reviews: 87,
        tag: 'New Arrival',
        colors: ['#2D2926', '#C2B280', '#FFFFFF'],
        sizes: ['S', 'M', 'L'],
        image: 'https://images.unsplash.com/photo-1566479691618-7c607a45a5e8?w=800&q=80',
    },
    {
        id: 3,
        name: 'Linen Sundress',
        price: 64.99,
        originalPrice: null,
        rating: 4.7,
        reviews: 203,
        tag: 'Summer Pick',
        colors: ['#FDFCF9', '#E6DEC9', '#D6CAAA'],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        image: 'https://images.unsplash.com/photo-1496747492877-6e3e60f0c8ca?w=800&q=80',
    },
    {
        id: 4,
        name: 'Classic Wrap Dress',
        price: 79.99,
        originalPrice: 110,
        rating: 4.6,
        reviews: 156,
        tag: 'Sale',
        colors: ['#8D815A', '#57503A', '#2D2926'],
        sizes: ['S', 'M', 'L'],
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
    },
]

const tagColors: Record<string, string> = {
    Bestseller: 'bg-primary text-cream-50',
    'New Arrival': 'bg-cream-950 text-cream-50',
    'Summer Pick': 'bg-[#d4af37] text-cream-50',
    Sale: 'bg-rose-700 text-white',
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 }
    }
}

const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
        opacity: 1, 
        y: 0,
        transition: { duration: 0.8, ease: "easeOut" as const }
    }
}

export default function FeaturedProducts() {
    return (
        <section className="py-32 px-4 bg-cream-50 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-cream-100/50 -skew-x-12 translate-x-1/2 pointer-events-none" />

            <div className="max-w-[1500px] mx-auto px-6 lg:px-24 relative z-10">
                
                {/* Header Sequence */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1 }}
                        className="max-w-2xl"
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <span className="w-12 h-px bg-primary/60" />
                            <span className="text-primary text-[10px] font-sans tracking-[0.2em] uppercase">The Collection</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-serif text-cream-950 mb-6" style={{ fontWeight: 300 }}>
                            EXQUISITE PIECES<br />
                            <span className="text-primary opacity-60">FOR EVERY OCCASION</span>
                        </h2>
                    </motion.div>
                    
                    <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="flex flex-col items-end gap-3"
                    >
                        <Link 
                            to="/products"
                            className="flex items-center gap-4 text-cream-950 text-xs font-bold tracking-[0.2em] uppercase hover:text-primary transition-colors group"
                        >
                            Explore All <ArrowRight size={18} strokeWidth={1.5} className="group-hover:translate-x-2 transition-transform" />
                        </Link>
                    </motion.div>
                </div>

                {/* Animated Grid */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16"
                >
                    {featuredProducts.map((product) => (
                        <motion.div
                            key={product.id}
                            variants={itemVariants}
                            className="group"
                        >
                            {/* Image Container */}
                            <div className="relative aspect-[3/4.2] overflow-hidden rounded-none bg-cream-100 shadow-sm transition-all duration-500 group-hover:shadow-2xl">
                                <Link to={`/product/${product.id}`}>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                    />
                                </Link>

                                {/* Top Badges */}
                                <div className="absolute top-5 left-5 right-5 flex justify-between items-start pointer-events-none">
                                    <span className={`text-[8px] uppercase tracking-[0.2em] font-black px-4 py-2 shadow-lg ${tagColors[product.tag]}`}>
                                        {product.tag}
                                    </span>
                                    <button className="p-3 bg-white/80 backdrop-blur-md text-cream-950 hover:bg-primary hover:text-white transition-all pointer-events-auto shadow-md rounded-full opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300">
                                        <Heart size={16} strokeWidth={1.5} />
                                    </button>
                                </div>

                                {/* Size Selection Overlay */}
                                <div className="absolute inset-0 bg-cream-950/20 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6 pointer-events-none group-hover:pointer-events-auto">
                                    <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-500 bg-white/95 backdrop-blur-md p-6 shadow-xl">
                                        <p className="text-[10px] text-cream-950 uppercase font-black tracking-[0.2em] mb-4 text-center">Select Size</p>
                                        <div className="flex flex-wrap justify-center gap-2 mb-6">
                                            {product.sizes.map(size => (
                                                <button key={size} className="w-8 h-8 border border-cream-200 flex items-center justify-center text-[10px] font-bold text-cream-600 hover:border-cream-950 hover:text-cream-950 transition-all">
                                                    {size}
                                                </button>
                                            ))}
                                        </div>
                                        <button className="w-full py-4 bg-cream-950 text-cream-50 text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-primary transition-all flex items-center justify-center gap-2">
                                            <ShoppingBag size={14} />
                                            Add to Bag
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="mt-8 px-2">
                                <Link to={`/product/${product.id}`} className="hover:text-primary transition-colors block mb-2">
                                    <h3 className="text-cream-950 text-lg font-serif" style={{ fontWeight: 300 }}>{product.name.toUpperCase()}</h3>
                                </Link>
                                
                                <div className="flex justify-between items-center mb-4">
                                     <div className="flex gap-1.5">
                                        {product.colors.map((color, i) => (
                                            <span
                                                key={i}
                                                className="w-3 h-3 rounded-full border border-cream-200"
                                                style={{ backgroundColor: color }}
                                            />
                                        ))}
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex gap-0.5">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    size={10}
                                                    fill={i < Math.floor(product.rating) ? "var(--color-primary)" : "none"}
                                                    className={i < Math.floor(product.rating) ? "text-primary" : "text-cream-300"}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className="text-xl text-cream-950 font-sans tracking-wide">${product.price}</span>
                                    {product.originalPrice && (
                                        <span className="text-sm text-cream-300 line-through font-medium font-sans">${product.originalPrice}</span>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
