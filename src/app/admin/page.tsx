import prisma from "@/lib/prisma";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
    Users,
    Calendar,
    DollarSign,
    MessageSquare,
    BarChart3,
    ChevronRight,
    Plus
} from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import Link from "next/link";

export default async function AdminDashboardPage() {
    // Fetch data with Prisma
    const [appointments, patientsCount, servicesCount, aiLogsCount] = await Promise.all([
        prisma.appointment.findMany({
            take: 5,
            orderBy: { createdAt: 'desc' },
            include: {
                patient: true,
                service: true
            }
        }),
        prisma.patient.count(),
        prisma.service.count(),
        prisma.aIConversation.count()
    ]);

    const stats = [
        { label: "Total Bookings", value: appointments.length.toString(), change: "+5.2%", icon: <Calendar className="w-5 h-5" /> },
        { label: "Patient Count", value: patientsCount.toString(), change: "+12%", icon: <Users className="w-5 h-5" /> },
        { label: "Services", value: servicesCount.toString(), change: "Active", icon: <Award className="w-5 h-5" /> },
        { label: "AI Interactions", value: aiLogsCount.toString(), change: "+3.1%", icon: <MessageSquare className="w-5 h-5" /> },
    ];

    return (
        <main className="min-h-screen bg-secondary/30 pb-20">
            <Navbar />

            <div className="pt-32 px-6 max-w-7xl mx-auto flex gap-12">
                {/* Sidebar */}
                <aside className="hidden lg:block w-64 space-y-2 pt-10">
                    <Link
                        href="/admin"
                        className="w-full flex items-center space-x-3 px-6 py-4 rounded-2xl font-bold bg-dental-navy text-white shadow-xl transition-all"
                    >
                        <BarChart3 className="w-5 h-5" />
                        <span>Overview</span>
                    </Link>
                    <Link
                        href="/admin/appointments"
                        className="w-full flex items-center space-x-3 px-6 py-4 rounded-2xl font-bold text-gray-500 hover:bg-white hover:text-dental-navy transition-all"
                    >
                        <Calendar className="w-5 h-5" />
                        <span>Appointments</span>
                    </Link>
                    <Link
                        href="/admin/ai-logs"
                        className="w-full flex items-center space-x-3 px-6 py-4 rounded-2xl font-bold text-gray-500 hover:bg-white hover:text-dental-navy transition-all"
                    >
                        <MessageSquare className="w-5 h-5" />
                        <span>AI Receptionist</span>
                    </Link>
                </aside>

                {/* Content Area */}
                <div className="flex-1 space-y-10 pt-10">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-serif font-bold text-dental-navy">Dashboard Overview</h1>
                            <p className="text-gray-500 text-sm">Welcome back, Admin</p>
                        </div>
                        <Link href="/book" className="flex items-center space-x-2 bg-dental-blue text-white px-6 py-3 rounded-full font-bold hover:scale-105 transition-all shadow-lg shadow-dental-blue/20">
                            <Plus className="w-5 h-5" />
                            <span>Create Record</span>
                        </Link>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {stats.map((s, i) => (
                            <div
                                key={i}
                                className="p-6 bg-white rounded-3xl border border-border flex flex-col justify-between shadow-sm"
                            >
                                <div className="flex items-center justify-between mb-8">
                                    <div className="w-10 h-10 rounded-2xl bg-secondary flex items-center justify-center text-dental-navy">
                                        {s.icon}
                                    </div>
                                    <span className={cn(
                                        "px-3 py-1 rounded-full text-xs font-bold",
                                        s.change.startsWith("+") ? "bg-green-100 text-green-600" : "bg-blue-100 text-blue-600"
                                    )}>
                                        {s.change}
                                    </span>
                                </div>
                                <div>
                                    <h4 className="text-3xl font-bold text-dental-navy mb-1">{s.value}</h4>
                                    <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest">{s.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Table Area */}
                    <div className="bg-white rounded-[2.5rem] border border-border overflow-hidden p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-2xl font-serif font-bold text-dental-navy">Recent Appointments</h3>
                            <Link href="/admin/appointments" className="text-sm font-bold text-dental-blue flex items-center space-x-2">
                                <span>View Full Schedule</span>
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-gray-200 text-gray-500 text-[10px] uppercase font-bold tracking-[0.2em]">
                                        <th className="pb-4">Patient</th>
                                        <th className="pb-4">Service</th>
                                        <th className="pb-4">Date & Time</th>
                                        <th className="pb-4">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border/50">
                                    {appointments.length > 0 ? appointments.map((app) => (
                                        <tr key={app.id} className="group hover:bg-secondary/50 transition-colors">
                                            <td className="py-6 flex items-center space-x-3">
                                                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-dental-navy font-bold uppercase">
                                                    {app.patient.fullName[0]}
                                                </div>
                                                <span className="font-bold text-dental-navy">{app.patient.fullName}</span>
                                            </td>
                                            <td className="py-6 text-sm text-gray-600">{app.service.name}</td>
                                            <td className="py-6">
                                                <p className="text-sm font-bold text-dental-navy">{app.appointmentDate.toLocaleDateString()}</p>
                                                <p className="text-xs text-gray-500 uppercase tracking-widest">{app.appointmentTime}</p>
                                            </td>
                                            <td className="py-6">
                                                <span className={cn(
                                                    "px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest",
                                                    app.status === "CONFIRMED" ? "bg-green-100 text-green-600" :
                                                        app.status === "PENDING" ? "bg-amber-100 text-amber-600" :
                                                            "bg-blue-100 text-blue-600"
                                                )}>
                                                    {app.status}
                                                </span>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan={4} className="py-12 text-center text-gray-500 font-medium">No appointments found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
const Award = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg>
);
