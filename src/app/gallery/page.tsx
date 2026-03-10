"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useState } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";

const galleryImages = [
    {
        before: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&h=600&fit=crop&auto=format",
        after: "https://images.unsplash.com/photo-1609856867271-1c485aa6f558?w=800&h=600&fit=crop&auto=format",
        title: "Full Arch Restoration",
        description: "Complex implant procedure to restore function and aesthetics."
    },
    {
        before: "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=800&h=600&fit=crop&auto=format",
        after: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&h=600&fit=crop&auto=format",
        title: "Professional Whitening",
        description: "Removal of deep stains for a bright, confident smile."
    },
    {
        before: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&h=600&fit=crop&auto=format",
        after: "https://images.unsplash.com/photo-1606265698531-7ce32d100809?w=800&h=600&fit=crop&auto=format",
        title: "Orthodontic Realignment",
        description: "Straighter teeth achieved through clear aligner therapy."
    }
];

export default function GalleryPage() {
    const [activeSlide, setActiveSlide] = useState(0);

    return (
        <main className="min-h-screen bg-secondary/10">
            <Navbar />

            <section className="pt-48 pb-20 px-6 text-center">
                <div className="max-w-4xl mx-auto">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-5xl md:text-8xl font-serif font-bold text-dental-navy mb-8"
                    >
                        Smile <span className="italic text-dental-blue">Gallery</span>
                    </motion.h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Witness the transformations that occur at Pro Dental Service.
                        Real patients, real results, life-changing smiles.
                    </p>
                </div>
            </section>

            <section className="py-20 px-6 max-w-7xl mx-auto">
                <div className="relative">
                    <div className="overflow-hidden rounded-[3rem] bg-white shadow-2xl border border-border">
                        <div className="flex flex-col md:row h-full">
                            {/* Before/After Comparison */}
                            <div className="w-full md:w-2/3 relative aspect-video group">
                                <Image
                                    src={galleryImages[activeSlide].after}
                                    alt="After"
                                    fill
                                    className="object-cover"
                                />
                                <motion.div
                                    initial={{ width: "50%" }}
                                    className="absolute inset-0 border-r-2 border-white z-10 overflow-hidden"
                                >
                                    <Image
                                        src={galleryImages[activeSlide].before}
                                        alt="Before"
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Before</div>
                                </motion.div>
                                <div className="absolute top-4 right-4 bg-dental-blue text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest z-20">After</div>
                            </div>

                            {/* Info Area */}
                            <div className="w-full md:w-1/3 p-12 flex flex-col justify-between">
                                <div>
                                    <h3 className="text-3xl font-serif font-bold text-dental-navy mb-4">
                                        {galleryImages[activeSlide].title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        {galleryImages[activeSlide].description}
                                    </p>
                                </div>

                                <div className="flex items-center space-x-6 mt-12">
                                    <button
                                        onClick={() => setActiveSlide((prev) => (prev > 0 ? prev - 1 : galleryImages.length - 1))}
                                        className="w-14 h-14 rounded-full border border-border flex items-center justify-center hover:bg-dental-navy hover:text-white transition-all"
                                    >
                                        <ChevronLeft />
                                    </button>
                                    <span className="font-bold text-dental-navy">
                                        {activeSlide + 1} / {galleryImages.length}
                                    </span>
                                    <button
                                        onClick={() => setActiveSlide((prev) => (prev < galleryImages.length - 1 ? prev + 1 : 0))}
                                        className="w-14 h-14 rounded-full border border-border flex items-center justify-center hover:bg-dental-navy hover:text-white transition-all"
                                    >
                                        <ChevronRight />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
