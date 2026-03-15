import { Leaf, Award, Truck, RotateCcw } from 'lucide-react'
import { motion } from 'framer-motion'

export default function About() {
    const values = [
        {
            icon: Leaf,
            title: 'Sustainable Fashion',
            desc: 'Every dress is crafted using ethically sourced fabrics and eco-conscious production processes.',
        },
        {
            icon: Award,
            title: 'Premium Quality',
            desc: 'Rigorous quality checks ensure every piece meets the highest standards before reaching you.',
        },
        {
            icon: Truck,
            title: 'Express Delivery',
            desc: 'Free shipping on orders over $80. Fast, reliable delivery across the GCC and beyond.',
        },
        {
            icon: RotateCcw,
            title: 'Easy Returns',
            desc: 'Not in love? Return within 30 days, no questions asked. Your satisfaction is our priority.',
        },
    ]

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" as const }
        }
    }

    return (
        <section className="py-32 px-4 bg-cream-50 overflow-hidden">
            <div className="max-w-[1500px] mx-auto px-6 lg:px-24">
                {/* Top banner */}
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-32 items-center mb-32">
                    {/* Image collage */}
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="relative h-[600px] w-full max-w-lg mx-auto lg:mx-0"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80"
                            alt="Siarah Brand Story"
                            className="absolute top-0 left-0 w-4/5 h-4/5 object-cover filter grayscale hover:grayscale-0 transition-all duration-1000"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80"
                            alt="Siarah Collection"
                            className="absolute bottom-0 right-0 w-2/3 h-2/3 object-cover shadow-2xl border-[8px] border-cream-50 filter grayscale hover:grayscale-0 transition-all duration-1000"
                        />
                        {/* Floating badge */}
                        <motion.div 
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.8, type: "spring" }}
                            className="absolute top-[40%] left-[80%] -translate-x-1/2 -translate-y-1/2 bg-cream-950 text-cream-50 rounded-full w-32 h-32 flex flex-col items-center justify-center shadow-2xl z-10 border border-cream-800"
                        >
                            <span className="text-4xl font-serif" style={{ fontWeight: 300 }}>10+</span>
                            <span className="text-[10px] tracking-[0.2em] text-center uppercase mt-1 text-primary">Years</span>
                        </motion.div>
                    </motion.div>

                    {/* Text */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <span className="w-12 h-px bg-primary/60" />
                            <span className="text-primary text-[10px] uppercase tracking-[0.2em] font-sans">The Legacy</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl text-cream-950 mb-10 leading-[1.1] font-serif" style={{ fontWeight: 300 }}>
                            DRESSING WOMEN FOR <br className="hidden md:block" />EVERY CHAPTER OF LIFE
                        </h2>
                        <div className="space-y-6 text-cream-900/80 mb-12 font-sans font-light leading-relaxed max-w-xl">
                            <p>
                                Siarah was born from a simple belief: every woman deserves to feel beautiful, confident, and comfortable — regardless of the occasion. Since 2015, we have been designing dresses that honor the modern woman's lifestyle.
                            </p>
                            <p>
                                From casual weekend brunch to black-tie galas, our collections are thoughtfully designed with attention to fit, fabric, and lasting style.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-12 pt-6 border-t border-cream-200">
                            {[
                                { value: '500+', label: 'Unique Styles' },
                                { value: '50k+', label: 'Happy Clients' },
                                { value: '15+', label: 'Countries' },
                            ].map((stat, i) => (
                                <motion.div 
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.6 + (i * 0.1) }}
                                >
                                    <div className="text-4xl text-cream-950 font-serif mb-2" style={{ fontWeight: 300 }}>{stat.value}</div>
                                    <div className="text-cream-500 text-[10px] uppercase tracking-[0.2em] font-sans">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Values */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pt-16"
                >
                    {values.map((v) => (
                        <motion.div key={v.title} variants={itemVariants} className="group border-l border-cream-200 pl-8">
                            <div className="w-12 h-12 bg-transparent flex items-center justify-center mb-8 border border-cream-200 rounded-full group-hover:bg-cream-950 transition-colors duration-500">
                                <v.icon size={20} className="text-cream-950 group-hover:text-primary transition-colors duration-500" strokeWidth={1} />
                            </div>
                            <h3 className="font-serif text-cream-950 mb-4 text-xl tracking-wide uppercase" style={{ fontWeight: 300 }}>{v.title}</h3>
                            <p className="text-cream-600 text-sm leading-relaxed font-sans font-light">{v.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
