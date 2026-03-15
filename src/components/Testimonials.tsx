import { Star, Quote } from 'lucide-react'
import { motion } from 'framer-motion'

const testimonials = [
    {
        id: 1,
        name: 'Amira Hassan',
        location: 'Dubai, UAE',
        rating: 5,
        text: 'The quality of my Silk Evening Gown is absolutely breathtaking. I wore it to a gala and received compliments all night. Siarah has become my go-to for elegant dresses.',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&q=80',
        dress: 'Silk Evening Gown',
    },
    {
        id: 2,
        name: 'Fatima Al-Rashid',
        location: 'Riyadh, KSA',
        rating: 5,
        text: 'I ordered three dresses and they all fit perfectly. The packaging was beautiful and delivery was super fast. Siarah truly understands what modern women want.',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
        dress: 'Floral Midi Dress',
    },
    {
        id: 3,
        name: 'Sara Khalid',
        location: 'Abu Dhabi, UAE',
        rating: 5,
        text: 'The Linen Sundress is perfect for summer. It\'s lightweight, stylish, and so comfortable. I\'ve worn it on multiple occasions and always get asked where I got it from!',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80',
        dress: 'Linen Sundress',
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

export default function Testimonials() {
    return (
        <section className="py-32 px-4 bg-cream-100/50 overflow-hidden">
            <div className="max-w-[1500px] mx-auto px-6 lg:px-24">
                
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1 }}
                    className="text-center mb-20"
                >
                    <div className="flex items-center justify-center gap-4 mb-6">
                        <span className="w-12 h-px bg-primary/60" />
                        <span className="text-primary text-[10px] font-sans tracking-[0.2em] uppercase">Kind Words</span>
                        <span className="w-12 h-px bg-primary/60" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-serif text-cream-950 mb-6 uppercase" style={{ fontWeight: 300 }}>
                        Customer Stories
                    </h2>
                    <p className="text-cream-600 font-sans font-light max-w-md mx-auto">
                        Thousands of women trust Siarah for their most cherished moments
                    </p>
                </motion.div>

                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {testimonials.map(t => (
                        <motion.div 
                            key={t.id} 
                            variants={itemVariants}
                            className="bg-cream-50 p-12 shadow-sm hover:shadow-2xl transition-all duration-700 relative border border-transparent hover:border-cream-200 group"
                        >
                            <Quote size={64} className="text-cream-200 absolute top-8 right-8 opacity-20 group-hover:text-primary group-hover:opacity-10 transition-colors duration-500" fill="currentColor" />
                            
                            {/* Stars */}
                            <div className="flex gap-1.5 mb-8 relative z-10">
                                {Array.from({ length: t.rating }).map((_, i) => (
                                    <Star key={i} size={14} fill="currentColor" className="text-primary" />
                                ))}
                            </div>
                            
                            {/* Text */}
                            <p className="text-cream-900/90 leading-loose text-sm mb-10 relative z-10 font-sans font-light">&ldquo;{t.text}&rdquo;</p>
                            
                            <div className="mt-auto relative z-10">
                                {/* Purchase */}
                                <div className="text-[9px] text-primary font-sans uppercase tracking-[0.2em] mb-8">Verified: {t.dress}</div>
                                
                                {/* Author */}
                                <div className="flex items-center gap-5 pt-8 border-t border-cream-200">
                                    <img
                                        src={t.avatar}
                                        alt={t.name}
                                        className="w-14 h-14 rounded-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700"
                                    />
                                    <div>
                                        <div className="font-serif text-cream-950 text-lg uppercase tracking-wide" style={{ fontWeight: 300 }}>{t.name}</div>
                                        <div className="text-cream-400 text-[10px] font-sans uppercase tracking-[0.2em] mt-1">{t.location}</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
