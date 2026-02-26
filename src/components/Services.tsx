"use client";

import { services } from "@/data/services";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function Services() {
    return (
        <section id="services" className="py-24 px-6 bg-zinc-950/50">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16">
                    <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Our Expertise</h2>
                    <p className="text-zinc-400 max-w-xl">
                        We provide a comprehensive range of digital services tailored to grow
                        your business in the modern landscape.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            className="group p-8 border border-white/5 hover:bg-white/[0.02] transition-colors relative overflow-hidden"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <div className="flex justify-between items-start mb-12">
                                <span className="text-zinc-600 font-mono text-sm leading-none">
                                    {(index + 1).toString().padStart(2, '0')}
                                </span>
                                <ArrowUpRight className="text-zinc-600 group-hover:text-white transition-colors" size={20} />
                            </div>

                            <h3 className="text-xl font-display font-semibold mb-3 group-hover:translate-x-1 transition-transform">
                                {service.title}
                            </h3>
                            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                                {service.shortDesc}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {service.deliverables?.slice(0, 3).map((item) => (
                                    <span
                                        key={item}
                                        className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-white/5 text-zinc-500"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
