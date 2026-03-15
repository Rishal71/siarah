import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import LatestProducts from '../components/LatestProducts'
import FeaturedProducts from '../components/FeaturedProducts'
import About from '../components/About'
import Testimonials from '../components/Testimonials'
import Newsletter from '../components/Newsletter'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" },
    transition: { duration: 0.8, ease: "easeOut" as const }
}

export default function HomePage() {
    return (
        <main className="overflow-hidden">
            <Hero />
            
            <motion.div {...fadeInUp}>
                <LatestProducts />
            </motion.div>
            
            <motion.div {...fadeInUp}>
                <FeaturedProducts />
            </motion.div>
            
            <motion.section id="about" {...fadeInUp}>
                <About />
            </motion.section>
            
            <motion.div {...fadeInUp}>
                <Testimonials />
            </motion.div>
            
            <motion.div {...fadeInUp}>
                <Newsletter />
            </motion.div>
            
            <motion.section id="contact" {...fadeInUp}>
                <Contact />
            </motion.section>
            
            <Footer />
        </main>
    )
}
