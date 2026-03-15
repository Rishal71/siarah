import { motion } from 'framer-motion'
import Footer from '../components/Footer'
import About from '../components/About'

export default function AboutPage() {
    return (
        <main className="pt-20 bg-cream-50">
            {/* Elegant Header */}
            <div className="bg-cream-950 py-32 px-4 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-64 h-64 bg-primary rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
                </div>
                <div className="relative z-10 max-w-4xl mx-auto">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-primary text-[10px] font-black tracking-[0.4em] uppercase mb-6 block">Our Story</span>
                        <h1 className="text-5xl md:text-7xl font-serif text-cream-50 italic mb-8">The Heritage of Siarah</h1>
                        <p className="text-cream-200/60 text-lg leading-relaxed font-serif italic max-w-2xl mx-auto">
                            Founded in 2015, Siarah was born from a vision to redefine modern femininity through timeless design and ethical craftsmanship.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Reusing the About component content for consistency, but as part of a dedicated page */}
            <About />

            {/* Additional "Our Craft" Section */}
            <section className="py-32 px-4 bg-cream-100/30">
                <div className="max-w-7xl mx-auto px-6 lg:px-24">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                        >
                            <h2 className="text-4xl font-serif text-cream-950 mb-8 uppercase" style={{ fontWeight: 300 }}>Meticulous Craftsmanship</h2>
                            <div className="space-y-6 text-cream-800/80 font-sans font-light leading-relaxed">
                                <p>
                                    Every Siarah piece begins with a sketch and a search for the finest textiles. We source our silks and linens from artisans who share our commitment to quality and longevity.
                                </p>
                                <p>
                                    Our production process is slow and intentional. We reject the pace of fast fashion, choosing instead to focus on details that ensure each dress becomes a cherished part of your wardrobe for years to come.
                                </p>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2 }}
                            className="aspect-[4/5] bg-cream-200 overflow-hidden"
                        >
                            <img 
                                src="/product_image/product_1.jpeg" 
                                alt="Craftsmanship" 
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    )
}
