import { motion } from 'framer-motion'
import Footer from '../components/Footer'
import Contact from '../components/Contact'

export default function ContactPage() {
    return (
        <main className="pt-20 bg-cream-50">
            {/* Elegant Header */}
            <div className="bg-cream-950 py-32 px-4 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
                </div>
                <div className="relative z-10 max-w-4xl mx-auto">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-primary text-[10px] font-black tracking-[0.4em] uppercase mb-6 block">Inquiries</span>
                        <h1 className="text-5xl md:text-7xl font-serif text-cream-50 italic mb-8">Let's Connect</h1>
                        <p className="text-cream-200/60 text-lg leading-relaxed font-serif italic max-w-2xl mx-auto">
                            Our dedicated support team and styling experts are here to assist you with any questions.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Reusing the Contact component content */}
            <Contact />

            {/* FAQ Preview or Map Section Could go here if needed */}
            <section className="pb-32 px-4 bg-cream-50">
                <div className="max-w-[1500px] mx-auto px-6 lg:px-24">
                    <div className="border-t border-cream-200 pt-20 flex flex-col items-center text-center">
                        <h2 className="text-2xl font-serif text-cream-950 mb-6 uppercase tracking-widest" style={{ fontWeight: 300 }}>Visit Our Flagship</h2>
                        <p className="text-cream-600 font-sans font-light max-w-md mb-8">
                            Experience the collection in person at our Dubai flagship boutique. Private styling appointments are available upon request.
                        </p>
                        <div className="h-[400px] w-full bg-cream-200 overflow-hidden rounded-none shadow-sm grayscale opacity-70">
                             {/* Placeholder for map or interior photo */}
                            <img 
                                src="/product_image/product_3.jpeg" 
                                alt="Store Interior" 
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    )
}
