"use client";

import { projects } from "@/data/projects";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Work() {
    return (
        <section id="work" className="py-24 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Selected Work</h2>
                        <p className="text-zinc-400 max-w-xl">
                            A curated collection of our most recent projects, spanning across
                            web development, AI, and design.
                        </p>
                    </div>
                    <button className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest hover:gap-4 transition-all">
                        See all projects <ArrowRight size={16} />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            className="group cursor-pointer"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-zinc-900 mb-6">
                                {/* Image Placeholder with Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-950 flex items-center justify-center p-12">
                                    <div className="text-center">
                                        <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">{project.category}</p>
                                        <p className="text-2xl font-display font-bold">{project.title}</p>
                                    </div>
                                </div>
                                {/* Real Image would go here */}
                                {/* <Image 
                    src={project.imageUrl || "/work/placeholder.jpg"} 
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                /> */}

                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                                    <div className="p-8 text-center max-w-sm">
                                        <p className="text-zinc-300 text-sm mb-4 leading-relaxed">
                                            {project.outcome}
                                        </p>
                                        <div className="flex flex-wrap justify-center gap-2">
                                            {project.techStack.map(tech => (
                                                <span key={tech} className="text-[10px] px-2 py-1 rounded-md bg-white/10 text-white">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-xl font-display font-semibold mb-1">{project.title}</h3>
                                    <p className="text-zinc-500 text-sm">{project.category}</p>
                                </div>
                                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                                    <ArrowRight size={18} className="-rotate-45" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
