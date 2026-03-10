"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        message: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setIsSuccess(true);
                setFormData({ name: "", phone: "", email: "", message: "" });
            }
        } catch (error) {
            console.error("Form submission error:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    if (isSuccess) {
        return (
            <main className="min-h-screen">
                <Navbar />
                <section className="pt-48 pb-20 px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="max-w-md mx-auto"
                    >
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle2 className="w-10 h-10 text-green-600" />
                        </div>
                        <h1 className="text-4xl font-serif font-bold text-dental-navy mb-4">Message Sent!</h1>
                        <p className="text-gray-600 mb-8">
                            Thank you for reaching out. We'll get back to you within 24 hours.
                        </p>
                        <button
                            onClick={() => setIsSuccess(false)}
                            className="px-8 py-4 bg-dental-navy text-white rounded-full font-bold hover:bg-dental-blue transition-all"
                        >
                            Send Another Message
                        </button>
                    </motion.div>
                </section>
                <Footer />
            </main>
        );
    }

    return (
        <main className="min-h-screen">
            <Navbar />

            <section className="pt-48 pb-20 px-6 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-8xl font-serif font-bold text-dental-navy mb-8"
                >
                    Contact <span className="italic text-dental-blue">Us</span>
                </motion.h1>
            </section>

            <section className="py-20 px-6 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                    <div className="space-y-12">
                        <div>
                            <h2 className="text-3xl font-serif font-bold text-dental-navy mb-8">Get in Touch</h2>
                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center text-dental-blue shrink-0">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-dental-navy">Our Address</h4>
                                        <p className="text-gray-600">123 Victoria Island, Lagos, Nigeria</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center text-dental-blue shrink-0">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-dental-navy">Phone Number</h4>
                                        <p className="text-gray-600">+234 800 DENTAL PRO</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center text-dental-blue shrink-0">
                                        <Mail className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-dental-navy">Email Us</h4>
                                        <p className="text-gray-600">hello@prodental.ng</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-3xl font-serif font-bold text-dental-navy mb-8">Opening Hours</h2>
                            <div className="space-y-4">
                                <div className="flex justify-between border-b border-border pb-2">
                                    <span className="font-medium text-gray-600">Monday - Friday</span>
                                    <span className="font-bold text-dental-navy">08:00 AM - 06:00 PM</span>
                                </div>
                                <div className="flex justify-between border-b border-border pb-2">
                                    <span className="font-medium text-gray-600">Saturday</span>
                                    <span className="font-bold text-dental-navy">09:00 AM - 02:00 PM</span>
                                </div>
                                <div className="flex justify-between pb-2 text-red-500">
                                    <span className="font-medium opacity-60">Sunday</span>
                                    <span className="font-bold">Closed</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-secondary/30 rounded-[3rem] p-12">
                        <h3 className="text-2xl font-serif font-bold text-dental-navy mb-8">Send us a Message</h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <input 
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Full Name" 
                                    required
                                    className="w-full p-5 rounded-2xl border border-border bg-white" 
                                />
                                <input 
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Phone Number" 
                                    className="w-full p-5 rounded-2xl border border-border bg-white" 
                                />
                            </div>
                            <input 
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                type="email"
                                placeholder="Email Address" 
                                required
                                className="w-full p-5 rounded-2xl border border-border bg-white" 
                            />
                            <textarea 
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Your Message" 
                                required
                                className="w-full p-5 rounded-2xl border border-border bg-white h-40" 
                            />
                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className="w-full py-5 bg-dental-navy text-white rounded-full font-bold hover:bg-dental-blue transition-all disabled:opacity-50"
                            >
                                {isSubmitting ? "Sending..." : "Send Message"}
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
