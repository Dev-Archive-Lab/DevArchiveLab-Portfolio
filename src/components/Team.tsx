"use client";

import { team } from "@/data/team";
import { motion } from "framer-motion";
import { Linkedin, Twitter, Github } from "lucide-react";

export function Team() {
    return (
        <section id="team" className="py-24 px-6 bg-zinc-950/30">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16 text-center">
                    <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Meet the Team</h2>
                    <p className="text-zinc-400 max-w-xl mx-auto">
                        The creative minds and technical experts dedicated to archiving
                        excellence in every line of code.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {team.map((member, index) => (
                        <motion.div
                            key={member.id}
                            className="group"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-zinc-900 mb-6 grayscale hover:grayscale-0 transition-all duration-500">
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />

                                {/* Placeholder Image Logic */}
                                <div className="w-full h-full flex items-center justify-center p-8 text-center text-zinc-500">
                                    {member.name.charAt(0)}
                                </div>

                                <div className="absolute bottom-6 left-6 right-6">
                                    <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                                        <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                                            <Linkedin size={14} />
                                        </button>
                                        <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                                            <Twitter size={14} />
                                        </button>
                                        <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                                            <Github size={14} />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <h3 className="text-lg font-display font-bold">{member.name}</h3>
                            <p className="text-blue-500 text-xs uppercase tracking-widest font-semibold mb-3">{member.role}</p>
                            <p className="text-zinc-500 text-sm leading-relaxed line-clamp-2">
                                {member.bio}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
