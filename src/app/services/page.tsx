"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { motion } from "framer-motion";
import { Star, ShieldCheck, Clock, Award, Hammer, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

const allServices = [
    {
        title: "General Dentistry",
        description: "Your foundation for lifelong dental health. We focus on prevention and maintenance.",
        icon: <ShieldCheck className="w-12 h-12 text-dental-blue" />,
        features: ["Oral Examinations", "Professional Cleaning", "X-Rays", "Fillings"]
    },
    {
        title: "Teeth Whitening",
        description: "Brighten your smile with our professional in-office whitening treatments.",
        icon: <Star className="w-12 h-12 text-dental-blue" />,
        features: ["In-Office Whitening", "Home Whitening Kits", "Laser Treatment"]
    },
    {
        title: "Dental Implants",
        description: "The gold standard for tooth replacement. Look and feel natural.",
        icon: <Award className="w-12 h-12 text-dental-blue" />,
        features: ["Single Tooth Replacement", "Multiple Teeth", "Full Arch Restore"]
    },
    {
        title: "Orthodontics",
        description: "Align your teeth and bite for a more aesthetic and functional smile.",
        icon: <Clock className="w-12 h-12 text-dental-blue" />,
        features: ["Traditional Braces", "Clear Aligners", "Retainers"]
    },
    {
        title: "Cosmetic Dentistry",
        description: "Transform your appearance with our range of aesthetic enhancements.",
        icon: <Sparkles className="w-12 h-12 text-dental-blue" />,
        features: ["Veneers", "Bonding", "Gum Contouring"]
    },
    {
        title: "Emergency Care",
        description: "Urgent dental problems require immediate attention. We're here to help.",
        icon: <Hammer className="w-12 h-12 text-dental-blue" />,
        features: ["Toothaches", "Broken Teeth", "Lost Fillings"]
    }
];

export default function ServicesPage() {
    return (
        <main className="min-h-screen">
            <Navbar />

            {/* Header */}
            <section className="pt-48 pb-20 px-6 bg-dental-navy text-white text-center">
                <div className="max-w-4xl mx-auto">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-serif font-bold mb-8"
                    >
                        Our Dental Services
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto"
                    >
                        From routine checkups to complete smile makeovers,
                        we provide professional care tailored to your specific needs.
                    </motion.p>
                </div>
            </section>

            {/* Grid */}
            <section className="py-32 px-6 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {allServices.map((s, i) => (
                        <motion.div
                            key={s.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="p-10 rounded-[2.5rem] bg-secondary/30 border border-transparent hover:border-dental-blue/20 hover:bg-white hover:shadow-2xl transition-all duration-500 group"
                        >
                            <div className="mb-8 group-hover:scale-110 transition-transform duration-500 origin-left">
                                {s.icon}
                            </div>
                            <h3 className="text-3xl font-serif font-bold text-dental-navy mb-4">{s.title}</h3>
                            <p className="text-gray-600 mb-8 leading-relaxed">{s.description}</p>

                            <ul className="space-y-3 mb-10">
                                {s.features.map((f, idx) => (
                                    <li key={idx} className="flex items-center space-x-2 text-sm font-medium text-gray-700">
                                        <div className="w-1.5 h-1.5 rounded-full bg-dental-blue" />
                                        <span>{f}</span>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href="/book"
                                className="flex items-center space-x-3 text-dental-blue font-bold group/link"
                            >
                                <span>Book This Service</span>
                                <div className="w-8 h-8 rounded-full border border-dental-blue/20 flex items-center justify-center group-hover/link:bg-dental-blue group-hover/link:text-white transition-all">
                                    <ArrowRight className="w-4 h-4" />
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section>

            <Footer />
        </main>
    );
}
