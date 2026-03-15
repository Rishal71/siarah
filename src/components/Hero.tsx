import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const heroImages = [
    '/product_image/product_1.jpeg',
    '/product_image/product_2.jpeg',
    '/product_image/product_3.jpeg',
    '/product_image/product_4.jpeg',
    '/product_image/product_5.jpeg'
]

const sideImages = [
    '/product_image/product_6.jpeg',
    '/product_image/product_7.jpeg'
]

export default function Hero() {
    const [currentIndex, setCurrentIndex] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % heroImages.length)
        }, 5000) // Change image every 5 seconds
        return () => clearInterval(timer)
    }, [])

    return (
        <section className="relative min-h-screen w-full overflow-hidden bg-cream-50 flex flex-col justify-center items-center transition-colors duration-500">
            
            {/* Left Vertical Nav/Socials */}
            <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="absolute left-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-16 z-20 hidden lg:flex"
            >
                <div className="flex flex-col gap-16 tracking-[0.2em] text-[10px] font-sans uppercase text-cream-600">
                    <a href="#" className="hover:text-primary transition-colors transform -rotate-90 origin-center whitespace-nowrap">Instagram</a>
                    <a href="#" className="hover:text-primary transition-colors transform -rotate-90 origin-center whitespace-nowrap">Facebook</a>
                    <a href="#" className="hover:text-primary transition-colors transform -rotate-90 origin-center whitespace-nowrap">Twitter</a>
                </div>
            </motion.div>

            {/* Left Bottom Vertical Text */}
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="absolute left-10 bottom-32 z-20 hidden lg:block"
            >
                 <span className="-rotate-90 block origin-bottom-left text-4xl font-serif text-cream-950/10 tracking-widest pl-10">
                     2024
                 </span>
            </motion.div>

            {/* Main Center Layout */}
            <div className="relative z-10 w-full max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-12 px-6 lg:px-24 h-full items-center">
                
                {/* Left Content Box */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="lg:col-span-3 lg:col-start-2 z-30 mt-32 lg:mt-0 px-4 lg:px-0"
                >
                    <span className="text-primary text-[10px] font-black tracking-[0.2em] uppercase mb-6 block">
                        Spring Collection '24
                    </span>
                    <p className="text-cream-800 text-sm leading-loose mb-10 max-w-[260px] font-sans font-light">
                        Discover silhouettes that celebrate the essence of modern femininity and heritage craftsmanship.
                    </p>
                    <Link 
                        to="/products"
                        className="flex items-center gap-4 text-cream-950 text-xs font-bold tracking-[0.2em] uppercase hover:text-primary transition-colors group"
                    >
                        Explore <ArrowRight size={18} strokeWidth={1.5} className="group-hover:translate-x-2 transition-transform" />
                    </Link>
                </motion.div>

                {/* Center Image Container */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="lg:col-span-5 lg:col-start-5 relative h-[50vh] lg:h-[75vh] w-full max-w-[450px] mx-auto z-10 mt-16 lg:mt-0"
                >
                    <div className="relative w-full h-full overflow-hidden shadow-2xl">
                        <AnimatePresence mode='wait'>
                            <motion.img 
                                key={currentIndex}
                                src={heroImages[currentIndex]}
                                alt="Product Show" 
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 0.9, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 2, ease: "easeInOut" }}
                                className="w-full h-full object-cover"
                            />
                        </AnimatePresence>
                    </div>
            
                </motion.div>

                {/* Right side partial view */}
                <motion.div 
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1.2, delay: 1.2 }}
                    className="hidden lg:block lg:col-span-3 lg:col-start-10 relative z-0 h-[45vh] w-56 ml-auto self-center mt-20 overflow-hidden"
                >
                    
                    <AnimatePresence mode='wait'>
                        <motion.img 
                            key={(currentIndex + 1) % sideImages.length}
                            src={sideImages[(currentIndex + 1) % sideImages.length]}
                            alt="Side Product" 
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 0.6, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 2, ease: "easeInOut" }}
                            className="w-full h-full object-cover"
                            style={{ objectPosition: 'left center' }}
                        />
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Bottom Credits Footer Bar */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.4 }}
                className="absolute bottom-10 w-full z-20 flex flex-col md:flex-row justify-center items-center gap-8 lg:gap-32 text-[10px] text-cream-600 font-sans tracking-[0.1em]"
            >
                <div className="flex items-center gap-6">
                    <div className="w-8 h-[2px] bg-primary/40" />
                    <span>Curated by Siarah Studio</span>
                </div>
                <div className="flex items-center gap-6 hidden md:flex">
                    <div className="w-8 h-[2px] bg-primary/40" />
                    <span>Visuals for Heritage</span>
                </div>
                <div className="hidden lg:block absolute right-24 pointer-events-auto">
                    <ArrowRight className="text-primary hover:text-cream-950 transition-colors cursor-pointer" size={32} strokeWidth={1} />
                </div>
            </motion.div>
        </section>
    )
}
