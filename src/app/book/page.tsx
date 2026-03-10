"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BookingForm } from "@/components/booking-form";
import { motion } from "framer-motion";

export default function BookPage() {
    return (
        <main className="min-h-screen bg-secondary/30">
            <Navbar />

            <div className="pt-32 pb-20 px-6">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-16"
                    >
                        <h1 className="text-4xl md:text-6xl font-serif font-bold text-dental-navy mb-6">
                            Schedule Your Visit
                        </h1>
                        <p className="text-lg text-gray-600 max-w-xl mx-auto">
                            Follow the simple steps below to book your appointment with our experts.
                            We'll confirm your details shortly.
                        </p>
                    </motion.div>

                    <BookingForm />
                </div>
            </div>

            <Footer />
        </main>
    );
}
