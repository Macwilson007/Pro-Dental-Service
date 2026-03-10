"use client";

import { useState, useRef, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, Bot, AlertCircle, Calendar, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type Message = {
    role: "user" | "assistant";
    content: string;
};

export default function AIReceptionist() {
    const [messages, setMessages] = useState<Message[]>([
        {
            role: "assistant",
            content: "Hello! I am the Pro Dental AI Assistant. How can I help you with your smile today?",
        },
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage = input;
        setInput("");
        setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
        setIsLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: [...messages, { role: "user", content: userMessage }] }),
            });

            const data = await response.json();

            if (data.content) {
                // Check if content is JSON (appointment creation)
                try {
                    const parsed = JSON.parse(data.content);
                    if (parsed.intent === "create_appointment") {
                        setMessages((prev) => [
                            ...prev,
                            { role: "assistant", content: `Excellent! I've pre-filled your booking details. Please confirm them on the next screen.` }
                        ]);
                        // Here we could redirect to /book with query params
                        return;
                    }
                } catch (e) {
                    // Normal text response
                    setMessages((prev) => [...prev, { role: "assistant", content: data.content }]);
                }
            }
        } catch (error) {
            setMessages((prev) => [
                ...prev,
                { role: "assistant", content: "I apologize, but I'm having connection issues. Please try again or call us directly." },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-secondary/50 flex flex-col">
            <Navbar />

            <div className="flex-1 flex flex-col pt-32 pb-10 px-6">
                <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col bg-white rounded-[2.5rem] shadow-2xl border border-border overflow-hidden">
                    {/* Chat Header */}
                    <div className="px-8 py-6 border-b border-gray-700 bg-dental-navy text-white flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 rounded-full bg-dental-blue flex items-center justify-center shadow-inner">
                                <Bot className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="font-bold text-lg">AI Receptionist</h2>
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                    <span className="text-[10px] uppercase tracking-widest opacity-60">System Online</span>
                                </div>
                            </div>
                        </div>
                        <div className="hidden sm:flex items-center space-x-3 bg-white/10 px-4 py-2 rounded-full">
                            <Sparkles className="w-4 h-4 text-dental-blue" />
                            <span className="text-xs font-medium">Powered by Advanced AI</span>
                        </div>
                    </div>

                    {/* Chat Messages */}
                    <div
                        ref={scrollRef}
                        className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 h-[500px]"
                    >
                        <AnimatePresence>
                            {messages.map((msg, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={cn(
                                        "flex w-full mb-4",
                                        msg.role === "user" ? "justify-end" : "justify-start"
                                    )}
                                >
                                    <div className={cn(
                                        "flex max-w-[80%] items-end space-x-3",
                                        msg.role === "user" ? "flex-row-reverse space-x-reverse" : "flex-row"
                                    )}>
                                        <div className={cn(
                                            "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                                            msg.role === "user" ? "bg-dental-blue text-white" : "bg-secondary text-dental-navy"
                                        )}>
                                            {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                                        </div>
                                        <div className={cn(
                                            "px-6 py-4 rounded-3xl text-sm leading-relaxed",
                                            msg.role === "user"
                                                ? "bg-dental-navy text-white rounded-br-none"
                                                : "bg-secondary text-dental-navy rounded-bl-none shadow-sm"
                                        )}>
                                            {msg.content}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-secondary p-4 rounded-3xl rounded-bl-none animate-pulse">
                                    <div className="flex space-x-2">
                                        <div className="w-2 h-2 bg-dental-navy/20 rounded-full" />
                                        <div className="w-2 h-2 bg-dental-navy/20 rounded-full" />
                                        <div className="w-2 h-2 bg-dental-navy/20 rounded-full" />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Chat Input */}
                    <div className="p-6 border-t border-border bg-secondary/20">
                        <div className="relative max-w-2xl mx-auto">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                                placeholder="Ask about dental services or book a visit..."
                                className="w-full pl-6 pr-16 py-5 rounded-full border border-border bg-white focus:outline-none focus:ring-4 focus:ring-dental-blue/10 transition-all text-sm font-medium"
                            />
                            <button
                                onClick={handleSendMessage}
                                disabled={isLoading}
                                className="absolute right-2 top-2 bottom-2 px-6 bg-dental-navy text-white rounded-full hover:bg-dental-blue transition-all flex items-center justify-center disabled:opacity-50"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                        <p className="text-[10px] text-center text-gray-500 mt-4 uppercase tracking-[0.2em] font-bold">
                            Secure Medical Communication Portal
                        </p>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
