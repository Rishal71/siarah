import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Send, Instagram, Facebook, Twitter } from 'lucide-react'

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
    const [sent, setSent] = useState(false)

    const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const submit = (e: React.FormEvent) => {
        e.preventDefault()
        setSent(true)
    }

    const info = [
        { icon: MapPin, label: 'Address', value: 'Al Maktoum St, Dubai, UAE' },
        { icon: Phone, label: 'Phone', value: '+971 4 123 4567' },
        { icon: Mail, label: 'Email', value: 'hello@siarah.com' },
        { icon: Clock, label: 'Hours', value: 'Mon–Sat: 10am – 8pm' },
    ]

    return (
        <section className="py-32 px-4 bg-cream-50 overflow-hidden">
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
                        <span className="text-primary text-[10px] font-sans tracking-[0.2em] uppercase">Get In Touch</span>
                        <span className="w-12 h-px bg-primary/60" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-serif text-cream-950 mb-6 uppercase" style={{ fontWeight: 300 }}>
                        We'd Love to Hear from You
                    </h2>
                    <p className="text-cream-600 font-sans font-light max-w-md mx-auto">
                        Whether it's a styling question or a general inquiry, our team is always here for you.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-5 gap-12">
                    {/* Info */}
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="lg:col-span-2 flex flex-col gap-6"
                    >
                        {/* Contact cards */}
                        {info.map(item => (
                            <div key={item.label} className="flex items-start gap-6 bg-cream-100/50 border border-cream-200/50 p-8 hover:border-cream-300 transition-colors duration-500">
                                <div className="w-12 h-12 bg-white flex items-center justify-center flex-shrink-0 border border-cream-200">
                                    <item.icon size={20} className="text-primary" strokeWidth={1} />
                                </div>
                                <div>
                                    <div className="text-[10px] font-sans uppercase tracking-[0.2em] text-cream-500 mb-1">{item.label}</div>
                                    <div className="text-cream-950 font-serif text-lg tracking-wide">{item.value}</div>
                                </div>
                            </div>
                        ))}

                        {/* Social */}
                        <div className="bg-cream-100/50 border border-cream-200/50 p-8">
                            <div className="text-[10px] font-sans uppercase tracking-[0.2em] text-cream-500 mb-4">Follow Us</div>
                            <div className="flex gap-4">
                                {[
                                    { icon: Instagram, label: 'Instagram', color: 'hover:text-primary' },
                                    { icon: Facebook, label: 'Facebook', color: 'hover:text-primary' },
                                    { icon: Twitter, label: 'Twitter', color: 'hover:text-primary' },
                                ].map(s => (
                                    <button
                                        key={s.label}
                                        aria-label={s.label}
                                        className={`w-12 h-12 bg-white border border-cream-200 flex items-center justify-center text-cream-500 ${s.color} hover:border-primary transition-all duration-500`}
                                    >
                                        <s.icon size={18} strokeWidth={1} />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="lg:col-span-3 bg-white border border-cream-200 p-10 lg:p-14 shadow-sm"
                    >
                        {sent ? (
                            <div className="flex flex-col items-center justify-center h-full text-center py-20 text-cream-950">
                                <div className="w-20 h-20 bg-cream-50 rounded-full flex items-center justify-center mb-8 border border-cream-200">
                                    <Send size={32} className="text-primary" strokeWidth={1} />
                                </div>
                                <h3 className="text-3xl font-serif mb-4 uppercase" style={{ fontWeight: 300 }}>Message Sent</h3>
                                <p className="text-cream-600 font-sans font-light">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                            </div>
                        ) : (
                            <form onSubmit={submit} className="flex flex-col gap-6">
                                <h3 className="text-2xl font-serif text-cream-950 mb-4 uppercase" style={{ fontWeight: 300 }}>Send Us a Message</h3>
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-[10px] font-sans uppercase tracking-[0.2em] text-cream-500" htmlFor="contact-name">Full Name</label>
                                        <input id="contact-name" name="name" value={form.name} onChange={handle} required placeholder="Jane Doe" className="border-b border-cream-200 bg-transparent px-0 py-3 text-sm focus:outline-none focus:border-cream-950 transition-colors font-sans font-light placeholder:text-cream-300" />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-[10px] font-sans uppercase tracking-[0.2em] text-cream-500" htmlFor="contact-email">Email</label>
                                        <input id="contact-email" name="email" type="email" value={form.email} onChange={handle} required placeholder="jane@email.com" className="border-b border-cream-200 bg-transparent px-0 py-3 text-sm focus:outline-none focus:border-cream-950 transition-colors font-sans font-light placeholder:text-cream-300" />
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2 mt-2">
                                    <label className="text-[10px] font-sans uppercase tracking-[0.2em] text-cream-500" htmlFor="contact-subject">Subject</label>
                                    <select id="contact-subject" name="subject" value={form.subject} onChange={handle} required className="border border-cream-200 bg-cream-50 px-4 py-4 text-sm focus:outline-none focus:border-cream-950 transition-colors font-sans font-light text-cream-700 cursor-pointer">
                                        <option value="">Select a topic…</option>
                                        <option value="order">Order Inquiry</option>
                                        <option value="return">Returns & Exchanges</option>
                                        <option value="styling">Styling Advice</option>
                                        <option value="wholesale">Wholesale</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div className="flex flex-col gap-2 mt-2">
                                    <label className="text-[10px] font-sans uppercase tracking-[0.2em] text-cream-500" htmlFor="contact-message">Message</label>
                                    <textarea id="contact-message" name="message" value={form.message} onChange={handle} required placeholder="Tell us how we can help…" rows={5} className="border border-cream-200 bg-cream-50 px-4 py-4 text-sm focus:outline-none focus:border-cream-950 transition-colors font-sans font-light placeholder:text-cream-300 resize-none" />
                                </div>
                                <button id="contact-submit" type="submit" className="mt-4 flex items-center justify-center gap-3 bg-cream-950 hover:bg-primary text-cream-50 py-5 px-8 transition-colors duration-500 text-[10px] tracking-[0.2em] uppercase font-bold">
                                    <Send size={16} strokeWidth={1.5} />
                                    Send Message
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

