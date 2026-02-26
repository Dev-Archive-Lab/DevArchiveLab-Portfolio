"use client";

import { motion } from "framer-motion";
import { CTAButton } from "./ui/CTAButton";
import { Button } from "./ui/Button";
import Link from "next/link";

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-20 overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-500/10 blur-[120px] rounded-full -z-10" />
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-500/5 blur-[100px] rounded-full -z-10" />

            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-semibold tracking-wider uppercase mb-8">
                        Digital Agency & AI Studio
                    </span>
                </motion.div>

                <motion.h1
                    className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-8 leading-[1.1]"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    Building the <span className="text-gradient">Digital Archive</span> of the Future.
                </motion.h1>

                <motion.p
                    className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    We design and develop high-performance websites, AI solutions, and
                    digital experiences that help businesses scale beyond boundaries.
                </motion.p>

                <motion.div
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    <CTAButton size="lg" className="w-full sm:w-auto">
                        Discuss Your Project
                    </CTAButton>
                    <Button variant="outline" size="lg" className="w-full sm:w-auto" asChild>
                        <Link href="#work">View Our Work</Link>
                    </Button>
                </motion.div>
            </div>

            {/* Hero Stats */}
            <motion.div
                className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 border-t border-white/5 pt-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
            >
                <div className="text-center">
                    <div className="text-3xl font-display font-bold">50+</div>
                    <div className="text-xs text-zinc-500 uppercase tracking-widest mt-1">Projects Done</div>
                </div>
                <div className="text-center">
                    <div className="text-3xl font-display font-bold">12+</div>
                    <div className="text-xs text-zinc-500 uppercase tracking-widest mt-1">AI Solutions</div>
                </div>
                <div className="text-center">
                    <div className="text-3xl font-display font-bold">99%</div>
                    <div className="text-xs text-zinc-500 uppercase tracking-widest mt-1">Client Satisfaction</div>
                </div>
                <div className="text-center">
                    <div className="text-3xl font-display font-bold">24/7</div>
                    <div className="text-xs text-zinc-500 uppercase tracking-widest mt-1">Support</div>
                </div>
            </motion.div>
        </section>
    );
}
