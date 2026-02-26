"use client";

import { testimonials } from "@/data/testimonials";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function Testimonials() {
    return (
        <section className="py-24 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16 text-center">
                    <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Client Feedback</h2>
                    <p className="text-zinc-400 max-w-xl mx-auto">
                        Don&apos;t just take our word for it. Here&apos;s what our clients have to say about working with us.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            className="p-8 rounded-3xl border border-white/5 bg-zinc-900/50 relative"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Quote className="text-blue-500/20 absolute top-8 right-8" size={40} />

                            <p className="text-lg text-zinc-300 italic mb-8 relative z-10">
                                &quot;{testimonial.quote}&quot;
                            </p>

                            <div>
                                <p className="font-bold">{testimonial.author}</p>
                                <p className="text-sm text-zinc-500">{testimonial.company}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
