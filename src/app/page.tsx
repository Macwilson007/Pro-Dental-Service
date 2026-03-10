"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Star, ShieldCheck, Clock, Award } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "General Dentistry",
    description: "Routine checkups and cleaning for a healthy foundation.",
    icon: <ShieldCheck className="w-10 h-10" />,
    href: "/services/general",
  },
  {
    title: "Teeth Whitening",
    description: "Brightness you can feel. Professional stains removal.",
    icon: <Star className="w-10 h-10" />,
    href: "/services/whitening",
  },
  {
    title: "Dental Implants",
    description: "Restore your confidence with permanent tooth replacements.",
    icon: <Award className="w-10 h-10" />,
    href: "/services/implants",
  },
  {
    title: "Orthodontics",
    description: "Expert alignment for a straight and beautiful smile.",
    icon: <Clock className="w-10 h-10" />,
    href: "/services/ortho",
  },
];

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <main className="relative bg-background">
      <Navbar />

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen overflow-hidden flex items-center justify-center pt-20">
          <motion.div
            style={{ y: heroY, opacity: heroOpacity }}
            className="absolute inset-0 z-0"
          >
            <Image
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&h=1080&fit=crop&auto=format"
              alt="Pro Dental Clinic"
              fill
              className="object-cover brightness-[0.85]"
              priority
            />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.2em] text-dental-blue uppercase bg-dental-blue/10 rounded-full">
              Lagos' Premier Dental Service
            </span>
            <h1 className="text-5xl md:text-8xl font-serif font-bold text-dental-navy mb-8 leading-[1.1] md:mx-auto md:max-w-4xl">
              Your Smile Deserves <br />
              <span className="italic text-dental-blue">Expert Care.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
              Experience the future of dentistry with Lagos' most advanced dental clinic.
              Modern technology meets compassionate professional care.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/book"
                className="w-full sm:w-auto px-8 py-4 bg-dental-navy text-white rounded-full font-bold text-lg hover:bg-dental-blue transition-all duration-300 shadow-xl shadow-dental-navy/20"
              >
                Book Appointment
              </Link>
              <Link
                href="/ai-receptionist"
                className="w-full sm:w-auto px-8 py-4 bg-white text-dental-navy border border-border rounded-full font-bold text-lg hover:bg-secondary transition-all"
              >
                Chat With AI Assistant
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-gray-500 mb-2">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-dental-blue to-transparent" />
        </motion.div>
      </section>

      {/* Featured Services */}
      <section className="py-32 px-6 bg-background relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-xl">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-dental-blue font-bold tracking-widest uppercase text-xs mb-4 block"
              >
                Our Expertise
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-serif font-bold text-dental-navy leading-tight"
              >
                Tailored dental solutions for life-changing results.
              </motion.h2>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <Link href="/services" className="group flex items-center space-x-3 text-dental-navy font-bold">
                <span>View All Services</span>
                <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:bg-dental-navy group-hover:text-white transition-all">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group p-8 rounded-3xl bg-secondary hover:bg-white border border-transparent hover:border-border transition-all duration-500 hover:shadow-2xl hover:shadow-dental-navy/5"
              >
                <div className="text-dental-blue mb-8 group-hover:scale-110 transition-transform duration-500 origin-left">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold text-dental-navy mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <Link href={service.href} className="text-sm font-bold text-dental-blue flex items-center space-x-2">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section Preview */}
      <section className="py-32 px-6 bg-dental-navy text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-[-20deg] translate-x-1/2" />

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
          <div className="w-full md:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/images/hero.png" // Placeholder, should be a doctor image
                alt="Our Clinic"
                fill
                className="object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ rotate: -10, opacity: 0 }}
              whileInView={{ rotate: 5, opacity: 1 }}
              viewport={{ once: true }}
              className="absolute -bottom-10 -right-10 bg-dental-blue p-8 rounded-2xl shadow-xl hidden lg:block"
            >
              <p className="text-4xl font-serif font-bold">15+</p>
              <p className="text-sm opacity-80 uppercase tracking-widest">Years of Excellence</p>
            </motion.div>
          </div>

          <div className="w-full md:w-1/2 space-y-8">
            <span className="text-dental-blue font-bold tracking-widest uppercase text-xs">Since 2010</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold leading-tight">
              A commitment to your comfort and health.
            </h2>
            <p className="text-gray-200 text-lg leading-relaxed">
              At Pro Dental Service, we believe that dental visits should be something you look forward to.
              Our clinic combines the latest in digital dentistry with a boutique environment designed for your comfort.
            </p>
            <div className="space-y-4 pt-4">
              {[
                "Award winning dental specialists",
                "Advanced 3D imaging technology",
                "Painless treatment protocols",
                "Flexible financial planning"
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <div className="w-6 h-6 rounded-full bg-dental-blue/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-dental-blue" />
                  </div>
                  <span className="text-gray-100">{item}</span>
                </div>
              ))}
            </div>
            <div className="pt-8">
              <Link
                href="/about"
                className="inline-block px-10 py-4 bg-white text-dental-navy rounded-full font-bold hover:bg-dental-blue hover:text-white transition-all"
              >
                Discover Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto bg-dental-navy rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-dental-blue/20 to-transparent pointer-events-none" />
          <h2 className="text-4xl md:text-7xl font-serif font-bold mb-8 relative z-10">
            Ready for a better <br />
            <span className="italic text-dental-blue">dental experience?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto relative z-10">
            Join thousands of satisfied patients who have transformed their smiles with Pro Dental Service.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <Link
              href="/book"
              className="w-full sm:w-auto px-10 py-5 bg-white text-dental-navy rounded-full font-bold text-xl hover:bg-dental-blue hover:text-white transition-all"
            >
              Consult With a Pro
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-10 py-5 bg-transparent border border-white/20 rounded-full font-bold text-xl hover:bg-white/10 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
