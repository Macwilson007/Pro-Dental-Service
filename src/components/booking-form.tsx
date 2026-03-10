"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar as CalendarIcon, Clock, User, Phone, CheckCircle2, ChevronRight, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { createAppointment } from "@/app/actions/booking";

const bookingSchema = z.object({
    service: z.string().min(1, "Please select a service"),
    date: z.string().min(1, "Please select a date"),
    time: z.string().min(1, "Please select a time"),
    full_name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Invalid phone number"),
    notes: z.string().optional(),
});

type BookingData = z.infer<typeof bookingSchema>;

const steps = [
    { id: 1, name: "Service", icon: <CalendarIcon className="w-5 h-5" /> },
    { id: 2, name: "Time", icon: <Clock className="w-5 h-5" /> },
    { id: 3, name: "Details", icon: <User className="w-5 h-5" /> },
];

const services = [
    "General Consultation",
    "Teeth Whitening",
    "Dental Implants",
    "Orthodontics",
    "Cosmetic Dentistry",
    "Emergency Care",
];

const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM",
    "12:00 PM", "02:00 PM", "03:00 PM",
    "04:00 PM", "05:00 PM"
];

export function BookingForm() {
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<BookingData>({
        resolver: zodResolver(bookingSchema),
    });

    const selectedService = watch("service");
    const selectedDate = watch("date");
    const selectedTime = watch("time");

    const onSubmit = async (data: BookingData) => {
        setIsSubmitting(true);
        setError(null);
        try {
            const result = await createAppointment(data);
            if (result.success) {
                setIsSuccess(true);
            } else {
                setError(result.error || "Something went wrong. Please try again.");
            }
        } catch (e) {
            console.error("Booking error:", e);
            setError("An unexpected error occurred. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const nextStep = () => setStep((s) => Math.min(s + 1, 3));
    const prevStep = () => setStep((s) => Math.max(s - 1, 1));

    if (isSuccess) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20"
            >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-3xl font-serif font-bold text-dental-navy mb-4">Appointment Scheduled!</h2>
                <p className="text-gray-600 mb-8 max-w-sm mx-auto">
                    Thank you, {watch("full_name")}. Your visit for {selectedService} is confirmed for {selectedDate} at {selectedTime}.
                </p>
                <Link
                    href="/"
                    className="inline-block px-10 py-4 bg-dental-navy text-white rounded-full font-bold"
                >
                    Return Home
                </Link>
            </motion.div>
        );
    }

    return (
        <div className="bg-white rounded-[2rem] shadow-2xl shadow-dental-navy/5 border border-border overflow-hidden">
            {/* Progress Bar */}
            <div className="bg-secondary px-8 py-6 flex justify-between border-b border-border">
                {steps.map((s) => (
                    <div
                        key={s.id}
                        className={cn(
                            "flex items-center space-x-3 transition-colors",
                            step >= s.id ? "text-dental-navy" : "text-gray-300"
                        )}
                    >
                        <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold",
                            step === s.id ? "bg-dental-navy text-white" : step > s.id ? "bg-dental-blue text-white" : "bg-gray-200 text-gray-600"
                        )}>
                            {s.id}
                        </div>
                        <span className="hidden sm:inline font-bold text-sm tracking-widest uppercase">{s.name}</span>
                    </div>
                ))}
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-8 md:p-12">
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div>
                                <h3 className="text-2xl font-serif font-bold text-dental-navy mb-6">Select a Service</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {services.map((s) => (
                                        <button
                                            key={s}
                                            type="button"
                                            onClick={() => {
                                                setValue("service", s);
                                                nextStep();
                                            }}
                                            className={cn(
                                                "p-5 rounded-2xl border text-left transition-all hover:shadow-md",
                                                selectedService === s
                                                    ? "bg-dental-navy text-white border-dental-navy"
                                                    : "bg-white border-border hover:border-dental-blue"
                                            )}
                                        >
                                            <span className="font-bold">{s}</span>
                                        </button>
                                    ))}
                                </div>
                                {errors.service && <p className="text-red-500 text-sm mt-2">{errors.service.message}</p>}
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div>
                                <h3 className="text-2xl font-serif font-bold text-dental-navy mb-6">When would you like to visit?</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                    <div className="space-y-4">
                                        <label className="text-sm font-bold text-gray-600 uppercase tracking-widest">Select Date</label>
                                        <input
                                            type="date"
                                            {...register("date")}
                                            className="w-full p-4 rounded-2xl border border-border focus:outline-none focus:ring-2 focus:ring-dental-blue/20"
                                            min={new Date().toISOString().split('T')[0]}
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-sm font-bold text-gray-600 uppercase tracking-widest">Preferred Time</label>
                                        <div className="grid grid-cols-2 gap-3">
                                            {timeSlots.map((t) => (
                                                <button
                                                    key={t}
                                                    type="button"
                                                    onClick={() => setValue("time", t)}
                                                    className={cn(
                                                        "py-3 rounded-xl border text-sm font-bold transition-all",
                                                        selectedTime === t
                                                            ? "bg-dental-blue text-white border-dental-blue"
                                                            : "bg-white border-border hover:border-dental-blue"
                                                    )}
                                                >
                                                    {t}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex justify-between pt-12">
                                    <button type="button" onClick={prevStep} className="flex items-center space-x-2 text-gray-700 font-bold">
                                        <ChevronLeft /> <span>Back</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={nextStep}
                                        disabled={!selectedDate || !selectedTime}
                                        className="px-10 py-4 bg-dental-navy text-white rounded-full font-bold disabled:opacity-50"
                                    >
                                        Continue
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <h3 className="text-2xl font-serif font-bold text-dental-navy mb-6">Patient Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-600 uppercase tracking-widest">Full Name</label>
                                    <input
                                        {...register("full_name")}
                                        placeholder="John Doe"
                                        className="w-full p-4 rounded-2xl border border-border bg-secondary/50"
                                    />
                                    {errors.full_name && <p className="text-red-500 text-xs">{errors.full_name.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-600 uppercase tracking-widest">Phone Number</label>
                                    <input
                                        {...register("phone")}
                                        placeholder="+234 ..."
                                        className="w-full p-4 rounded-2xl border border-border bg-secondary/50"
                                    />
                                    {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message}</p>}
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-xs font-bold text-gray-600 uppercase tracking-widest">Email Address</label>
                                    <input
                                        {...register("email")}
                                        placeholder="john@example.com"
                                        className="w-full p-4 rounded-2xl border border-border bg-secondary/50"
                                    />
                                    {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-xs font-bold text-gray-600 uppercase tracking-widest">Notes (Optional)</label>
                                    <textarea
                                        {...register("notes")}
                                        placeholder="Any special requests or symptoms?"
                                        className="w-full p-4 rounded-2xl border border-border bg-secondary/50 h-32"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-between pt-12">
                                <button type="button" onClick={prevStep} className="flex items-center space-x-2 text-gray-700 font-bold">
                                    <ChevronLeft /> <span>Back</span>
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="px-10 py-4 bg-dental-blue text-white rounded-full font-bold shadow-lg shadow-dental-blue/20 hover:scale-105 transition-all"
                                >
                                    {isSubmitting ? "Confirming..." : "Confirm Appointment"}
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </form>
        </div>
    );
}
