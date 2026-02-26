"use client";

import { CTAButton } from "./ui/CTAButton";
import { Mail, MessageCircle } from "lucide-react";

export function Contact() {
    return (
        <section id="contact" className="py-24 px-6 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full -z-10" />

            <div className="max-w-4xl mx-auto glass rounded-3xl p-8 md:p-16 text-center border border-white/10">
                <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">Ready to start your project?</h2>
                <p className="text-zinc-400 text-lg mb-12 max-w-2xl mx-auto">
                    We&apos;re currently accepting new projects for Q2 2026.
                    Message us on WhatsApp for the fastest response and a free consultation.
                </p>

                <div className="flex flex-col items-center gap-8">
                    <CTAButton size="lg" className="w-full sm:w-auto h-16 px-10 text-xl gap-3">
                        <MessageCircle size={24} />
                        Let&apos;s Chat on WhatsApp
                    </CTAButton>

                    <div className="flex flex-col sm:flex-row items-center gap-8 text-zinc-500">
                        <a href="mailto:hello@dev-archive-lab.com" className="flex items-center gap-2 hover:text-white transition-colors">
                            <Mail size={18} />
                            hello@dev-archive-lab.com
                        </a>
                        <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-zinc-800" />
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            Typically replies in under 2 hours
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
