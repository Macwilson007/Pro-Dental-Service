import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-dental-navy text-white pt-20 pb-10 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-700 pb-12">
                <div className="space-y-6">
                    <Link href="/" className="text-2xl font-serif font-bold tracking-tight">
                        PRO<span className="text-dental-blue">DENTAL</span>
                    </Link>
                    <p className="text-gray-300 text-sm leading-relaxed">
                        Leading the way in dental excellence in Lagos. We combine modern technology with a gentle touch to provide the best care for your family.
                    </p>
                    <div className="flex space-x-4">
                        <Link href="#" className="p-2 bg-white/5 rounded-full hover:bg-dental-blue transition-colors">
                            <Instagram className="w-5 h-5" />
                        </Link>
                        <Link href="#" className="p-2 bg-white/5 rounded-full hover:bg-dental-blue transition-colors">
                            <Facebook className="w-5 h-5" />
                        </Link>
                        <Link href="#" className="p-2 bg-white/5 rounded-full hover:bg-dental-blue transition-colors">
                            <Twitter className="w-5 h-5" />
                        </Link>
                    </div>
                </div>

                <div>
                    <h4 className="font-bold text-lg mb-6">Quick Links</h4>
<ul className="space-y-4 text-gray-300 text-sm">
                        <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                        <li><Link href="/services" className="hover:text-white transition-colors">Our Services</Link></li>
                        <li><Link href="/gallery" className="hover:text-white transition-colors">Smile Gallery</Link></li>
                        <li><Link href="/book" className="hover:text-white transition-colors">Book Appointment</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-lg mb-6">Our Services</h4>
<ul className="space-y-4 text-gray-300 text-sm">
                        <li><Link href="#" className="hover:text-white transition-colors">General Dentistry</Link></li>
                        <li><Link href="#" className="hover:text-white transition-colors">Teeth Whitening</Link></li>
                        <li><Link href="#" className="hover:text-white transition-colors">Dental Implants</Link></li>
                        <li><Link href="#" className="hover:text-white transition-colors">Orthodontics</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-lg mb-6">Contact Us</h4>
                    <ul className="space-y-4 text-gray-300 text-sm">
                        <li className="flex items-start space-x-3">
                            <MapPin className="w-5 h-5 text-dental-blue shrink-0" />
                            <span>123 Victoria Island, Lagos, Nigeria</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <Phone className="w-5 h-5 text-dental-blue shrink-0" />
                            <span>+234 800 DENTAL PRO</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <Mail className="w-5 h-5 text-dental-blue shrink-0" />
                            <span>hello@prodental.ng</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto pt-8 flex flex-col md:row justify-between items-center text-gray-500 text-xs">
                <p>© {new Date().getFullYear()} Pro Dental Service. All rights reserved.</p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                    <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
                    <Link href="/terms" className="hover:text-white">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
}
