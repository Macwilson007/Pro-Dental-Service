"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            <section className="pt-48 pb-20 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:row items-center gap-20">
                    <div className="w-full md:w-1/2">
                        <motion.h1
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-5xl md:text-8xl font-serif font-bold text-dental-navy leading-tight mb-8"
                        >
                            Excellence in <br />
                            <span className="italic text-dental-blue">Lagos Modern</span> <br />
                            Dentistry.
                        </motion.h1>
                        <p className="text-xl text-gray-600 leading-relaxed mb-10">
                            Founded in 2010, Pro Dental Service has been at the forefront of digital dentistry in Nigeria.
                            We combine world-class expertise with a patient-centric approach to provide a unique dental experience.
                        </p>
                    </div>
                    <div className="w-full md:w-1/2 relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                        <Image
                            src="https://images.unsplash.com/photo-1606265698531-7ce32d100809?w=800&h=1000&fit=crop&auto=format"
                            alt="Our Modern Clinic"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </section>

            <section className="py-32 px-6 bg-secondary/30">
                <div className="max-w-7xl mx-auto text-center mb-20">
                    <h2 className="text-4xl md:text-6xl font-serif font-bold text-dental-navy mb-6">Our Mission</h2>
                    <p className="text-xl text-gray-500 max-w-3xl mx-auto italic">
                        "To provide premium, pain-free dental care that restores not just smiles, but confidence and health, using the most advanced technology available globally."
                    </p>
                </div>

                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
                    {[
                        { title: "Advanced Tech", desc: "We use 3D digital imaging and AI-assisted diagnostics for precision care." },
                        { title: "Patient Comfort", desc: "Our clinic is designed as a relaxing boutique space, far from the cold clinical feel." },
                        { title: "Expert Team", desc: "Our dentists are internationally trained and specialists in their respective fields." }
                    ].map((item, i) => (
                        <div key={i} className="p-10 bg-white rounded-3xl border border-border shadow-sm">
                            <h3 className="text-2xl font-serif font-bold text-dental-navy mb-4">{item.title}</h3>
                            <p className="text-gray-600">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <Footer />
        </main>
    );
}
