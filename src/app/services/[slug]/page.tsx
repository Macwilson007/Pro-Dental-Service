"use client";

import { useParams } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const serviceDetails: Record<string, any> = {
    "general": {
        title: "General Dentistry",
        description: "Maintaining a healthy smile starts with the basics. Our general dentistry services focus on prevention, early detection, and professional maintenance.",
        benefits: ["Detailed oral exams", "Digital X-rays", "Pain-free cleanings", "Composite fillings"]
    },
    "whitening": {
        title: "Teeth Whitening",
        description: "Our professional grade whitening systems can brighten your teeth by up to 8 shades in just one session, securely and comfortably.",
        benefits: ["Instant results", "Enamel safe", "Long-lasting brightness", "Custom takeaway kits"]
    },
    "implants": {
        title: "Dental Implants",
        description: "A permanent, natural-looking solution for missing teeth. Dental implants act exactly like real tooth roots, preserving jaw health and function.",
        benefits: ["Natural appearance", "Lifelong solution", "No diet restrictions", "High success rate"]
    },
    "ortho": {
        title: "Orthodontics",
        description: "Achieve the straight smile you've always wanted with our modern orthodontic treatments. We offer both traditional braces and clear aligners.",
        benefits: ["Clear aligners available", "Traditional braces", "Free consultations", "Flexible payment plans"]
    },
    "cosmetic": {
        title: "Cosmetic Dentistry",
        description: "Transform your smile with our range of cosmetic dental procedures. From veneers to bonding, we create beautiful, natural-looking results.",
        benefits: ["Custom veneers", "Dental bonding", "Gum contouring", "Smile makeovers"]
    },
    "emergency": {
        title: "Emergency Care",
        description: "Dental emergencies can happen at any time. Our team is ready to provide immediate care for toothaches, broken teeth, and other urgent issues.",
        benefits: ["Same-day appointments", "24/7 availability", "Pain-free treatments", "Full emergency services"]
    }
};

export default function ServiceDetail() {
    const params = useParams();
    const slug = params.slug as string;
    const service = serviceDetails[slug] || serviceDetails["general"];

    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            <section className="pt-48 pb-20 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:row items-center gap-20">
                    <div className="w-full md:w-1/2 space-y-8">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-8xl font-serif font-bold text-dental-navy leading-tight"
                        >
                            {service.title}
                        </motion.h1>
                        <p className="text-xl text-gray-600 leading-relaxed">
                            {service.description}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {service.benefits.map((b: string) => (
                                <div key={b} className="flex items-center space-x-3 bg-secondary/50 p-4 rounded-2xl">
                                    <CheckCircle2 className="w-5 h-5 text-dental-blue" />
                                    <span className="font-bold text-sm text-dental-navy uppercase tracking-widest">{b}</span>
                                </div>
                            ))}
                        </div>
                        <div className="pt-8">
                            <Link
                                href="/book"
                                className="inline-block px-10 py-5 bg-dental-navy text-white rounded-full font-bold text-xl hover:bg-dental-blue transition-all shadow-xl shadow-dental-navy/10"
                            >
                                Schedule Consultation
                            </Link>
                        </div>
                    </div>
                    <div className="w-full md:w-1/2 relative aspect-square bg-secondary rounded-[3rem] overflow-hidden">
                        {/* Dynamic Image would go here */}
                        <div className="absolute inset-0 bg-gradient-to-br from-dental-blue/20 to-transparent flex items-center justify-center p-20 text-center">
                            <span className="text-dental-navy font-serif italic text-3xl opacity-40">Clinical Excellence Imagery</span>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
