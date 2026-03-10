"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { motion } from "framer-motion"
import { Lock, Mail, Loader2, AlertCircle } from "lucide-react"

export default function AdminLoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError("")

        try {
            const result = await signIn("credentials", {
                email,
                password,
                redirect: false,
            })

            if (result?.error) {
                setError("Invalid email or password")
            } else {
                router.push("/admin")
                router.refresh()
            }
        } catch (err) {
            setError("Something went wrong. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="min-h-screen bg-secondary/30 flex flex-col items-center justify-center px-6">
            <Navbar />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md bg-white rounded-[2.5rem] p-10 shadow-2xl border border-border mt-20"
            >
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-serif font-bold text-dental-navy mb-2">Admin Portal</h1>
                    <p className="text-gray-500 text-sm">Secure access for clinical management</p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-2xl flex items-center gap-3 text-destructive text-sm font-bold animate-in fade-in slide-in-from-top-1">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-gray-500 ml-4">
                            Registry Email
                        </label>
                        <div className="relative group">
                            <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-dental-blue transition-colors" />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-secondary/50 border-none rounded-full py-4 pl-14 pr-6 focus:ring-2 focus:ring-dental-blue transition-all"
                                placeholder="admin@prodental.ng"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-gray-500 ml-4">
                            Access Code
                        </label>
                        <div className="relative group">
                            <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-dental-blue transition-colors" />
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-secondary/50 border-none rounded-full py-4 pl-14 pr-6 focus:ring-2 focus:ring-dental-blue transition-all"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-dental-navy text-white rounded-full py-4 font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-dental-navy/20 flex items-center justify-center gap-2"
                    >
                        {loading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            "Authorize Access"
                        )}
                    </button>

                    <p className="text-center text-[10px] text-gray-400 uppercase font-bold tracking-widest pt-4">
                        Authorized Personnel Only
                    </p>
                </form>
            </motion.div>

            <div className="mt-10 text-gray-300 text-[10px] font-bold tracking-tighter uppercase">
                Pro Dental Lagos &copy; 2026
            </div>

            <div className="opacity-0 pointer-events-none">
                <Footer />
            </div>
        </main>
    )
}
