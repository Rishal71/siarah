import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const latestProducts = [
    {
        id: 1,
        name: 'Floral Midi Dress',
        price: '$89.99',
        image: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=600&q=80',
    },
    {
        id: 2,
        name: 'Silk Evening Gown',
        price: '$159.99',
        image: 'https://images.unsplash.com/photo-1566479691618-7c607a45a5e8?w=600&q=80',
    },
    {
        id: 3,
        name: 'Linen Sundress',
        price: '$64.99',
        image: 'https://images.unsplash.com/photo-1496747492877-6e3e60f0c8ca?w=600&q=80',
    },
    {
        id: 4,
        name: 'Classic Wrap Dress',
        price: '$79.99',
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
    },
]

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2 }
    }
}

const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
        opacity: 1, 
        y: 0,
        transition: { duration: 0.8, ease: "easeOut" as const }
    }
}

export default function LatestProducts() {
    return (
        <section className="py-32 px-4 bg-cream-50 overflow-hidden">
            <div className="max-w-[1500px] mx-auto px-6 lg:px-24">
                
                {/* Header Sequence */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1 }}
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <span className="w-12 h-px bg-primary/60" />
                            <span className="text-primary text-[10px] font-sans tracking-[0.2em] uppercase">New Arrivals</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-serif text-cream-950 uppercase" style={{ fontWeight: 300 }}>
                            LATEST PRODUCTS
                        </h2>
                    </motion.div>
                    
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        <Link 
                            to="/products"
                            className="flex items-center gap-4 text-cream-950 text-xs font-bold tracking-[0.2em] uppercase hover:text-primary transition-colors group"
                        >
                            View All <ArrowRight size={18} strokeWidth={1.5} className="group-hover:translate-x-2 transition-transform" />
                        </Link>
                    </motion.div>
                </div>

                {/* Animated Grid */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {latestProducts.map((product) => (
                        <motion.div key={product.id} variants={itemVariants}>
                            <Link
                                to={`/product/${product.id}`}
                                className="group block relative overflow-hidden aspect-[3/4.5] cursor-pointer bg-cream-100"
                            >
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="absolute inset-0 w-full h-full object-cover filter grayscale opacity-80 transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-100"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-cream-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                                
                                <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col items-center text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                                    <h3 className="text-lg md:text-xl font-serif text-cream-50 whitespace-nowrap mb-2 pointer-events-none" style={{ fontWeight: 300 }}>
                                        {product.name.toUpperCase()}
                                    </h3>
                                    <div className="w-0 h-px bg-primary transition-all duration-700 group-hover:w-16 mb-4" />
                                    <p className="text-cream-50/90 text-sm font-sans tracking-[0.2em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                                        {product.price}
                                    </p>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}

