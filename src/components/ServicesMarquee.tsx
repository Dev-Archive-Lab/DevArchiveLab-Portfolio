"use client";

import { services } from "@/data/services";
import { motion } from "framer-motion";

export function ServicesMarquee() {
    const marqueeItems = [...services, ...services]; // Duplicate for seamless loop

    return (
        <div className="py-12 border-y border-white/5 bg-zinc-950/30 overflow-hidden select-none">
            <div className="flex whitespace-nowrap">
                <motion.div
                    className="flex gap-12 px-6"
                    animate={{
                        x: [0, -1000], // Adjust distance based on content
                    }}
                    transition={{
                        duration: 30,
                        ease: "linear",
                        repeat: Infinity,
                    }}
                >
                    {marqueeItems.map((service, index) => (
                        <div
                            key={`${service.id}-${index}`}
                            className="flex items-center gap-4 text-2xl md:text-3xl font-display font-bold text-zinc-700 hover:text-white transition-colors cursor-default"
                        >
                            <span className="w-2 h-2 rounded-full bg-blue-500" />
                            {service.title.toUpperCase()}
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
