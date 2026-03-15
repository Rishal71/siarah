import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Newsletter() {
    const [email, setEmail] = useState('')
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (email) setSubmitted(true)
    }

    return (
        <section className="py-32 px-4 bg-cream-100 relative overflow-hidden">
            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[100px] -mr-40 -mt-20 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-cream-200/40 blur-[80px] -ml-20 -mb-20 pointer-events-none" />

            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1 }}
                className="max-w-2xl mx-auto text-center relative z-10"
            >
                <div className="flex items-center justify-center gap-4 mb-8">
                    <span className="w-12 h-px bg-primary/60" />
                    <span className="text-primary text-[10px] font-sans tracking-[0.2em] uppercase">Stay In The Loop</span>
                    <span className="w-12 h-px bg-primary/60" />
                </div>
                
                <h2 className="text-4xl md:text-5xl font-serif text-cream-950 mb-6 uppercase" style={{ fontWeight: 300 }}>
                    Get 15% Off
                </h2>
                
                <p className="text-cream-600 mb-12 font-sans font-light leading-relaxed">
                    Subscribe to our exclusive newsletter and be the first to know about new arrivals, private collections, and style inspiration.
                </p>

                {submitted ? (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-cream-50/50 backdrop-blur-sm border border-cream-200 p-12 text-cream-950 shadow-sm"
                    >
                        <div className="text-4xl mb-6 text-primary" style={{ fontWeight: 300 }}>✧</div>
                        <div className="font-serif text-2xl tracking-wide uppercase mb-2" style={{ fontWeight: 300 }}>You're on the list</div>
                        <div className="text-cream-600 font-light font-sans text-sm">Your 15% discount code has been sent to your inbox.</div>
                    </motion.div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 relative">
                        <input
                            id="newsletter-email"
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="Enter your email address"
                            required
                            className="flex-1 px-8 py-5 bg-cream-50 border border-cream-200 text-cream-950 placeholder-cream-400 focus:outline-none focus:border-cream-950 transition-colors duration-300 font-sans font-light text-sm"
                        />
                        <button
                            id="newsletter-submit"
                            type="submit"
                            className="px-12 py-5 bg-cream-950 text-cream-50 font-bold hover:bg-primary transition-colors duration-500 text-[10px] tracking-[0.2em] uppercase whitespace-nowrap"
                        >
                            Subscribe
                        </button>
                    </form>
                )}

                <p className="text-cream-400 text-[9px] mt-8 uppercase tracking-[0.2em] font-sans">
                    Safe & secure checkout. Unsubscribe at any time.
                </p>
            </motion.div>
        </section>
    )
}

