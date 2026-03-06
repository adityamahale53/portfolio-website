"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

type ProjectDetail = {
    description: string;
    images: string[];
};

const projectDetails: Record<string, ProjectDetail> = {
    "TOMATO DISEASE DETECTION AI": {
        description: "An AI-powered system utilizing Computer Vision and Deep Learning to identify and classify diseases in tomato plant leaves to assist farmers.",
        images: ["https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&q=80&w=800", "https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=800"]
    },
    "BLINKIT LOCATION HEATMAP": {
        description: "A geographical heatmap visualization tool to analyze delivery densities and optimize logistical routing across urban environments.",
        images: ["https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800", "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=800"]
    },
    "BUS TRACKING API SYSTEM": {
        description: "A robust REST API designed to track city buses in real-time, providing precise arrival predictions and live location geospatial data.",
        images: ["https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800", "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=800"]
    },
    "FULL STACK PORTFOLIO": {
        description: "A premium, fully responsive portfolio application built with Next.js, explicitly showcasing fluid animations and modern UI/UX principles.",
        images: ["https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800", "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800"]
    }
};

export default function Projects() {
    const [selectedProject, setSelectedProject] = useState<string | null>(null);

    return (
        <section id="projects" className="py-24 px-6 md:px-12 bg-[#ebe5d9] text-[#2c2b29] min-h-0 md:min-h-screen relative overflow-hidden">
            {/* Using the Anton font logic and styling directly from the Stitch mockup */}
            <div className="flex-1 flex flex-col justify-center px-4 relative pb-24 max-w-7xl mx-auto">
                <div className="text-center mb-12 md:mb-20">
                    <h2 className="font-anton uppercase text-2xl md:text-5xl tracking-wide inline-block">PROJECTS</h2>
                </div>

                <div className="flex flex-col items-center space-y-2 md:space-y-4 lg:space-y-6">
                    {/* TOMATO DISEASE DETECTION AI */}
                    <div className="group relative flex justify-center w-full md:w-auto z-50">
                        <h1
                            onClick={() => setSelectedProject("TOMATO DISEASE DETECTION AI")}
                            className="text-[#aba69a] hover:text-[#2c2b29] transition-colors duration-200 font-anton uppercase leading-[0.85] text-[32px] sm:text-[48px] md:text-[72px] lg:text-[96px] cursor-pointer text-center px-4"
                        >
                            TOMATO DISEASE DETECTION AI
                        </h1>
                        <div className="opacity-0 group-hover:opacity-100 pointer-events-none absolute left-0 md:-left-48 top-1/2 -translate-y-1/2 transition-opacity duration-500 z-0">
                            <div className="w-32 h-32 md:w-64 md:h-64 rounded-3xl shadow-2xl overflow-hidden relative rotate-[-6deg]">
                                <img src="https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&q=80&w=600" alt="Tomato Leaf" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>

                    {/* BLINKIT LOCATION HEATMAP */}
                    <div className="group relative flex justify-center w-full md:w-auto z-40">
                        <h1
                            onClick={() => setSelectedProject("BLINKIT LOCATION HEATMAP")}
                            className="text-[#aba69a] hover:text-[#2c2b29] transition-colors duration-200 font-anton uppercase leading-[0.85] text-[32px] sm:text-[48px] md:text-[72px] lg:text-[96px] cursor-pointer text-center px-4"
                        >
                            BLINKIT LOCATION HEATMAP
                        </h1>
                        <div className="opacity-0 group-hover:opacity-100 pointer-events-none absolute right-0 md:-right-48 top-1/2 -translate-y-1/2 transition-opacity duration-500 z-0">
                            <div className="w-32 h-32 md:w-64 md:h-64 rounded-3xl shadow-2xl overflow-hidden relative rotate-[4deg] bg-[#f8cb46] p-4">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Blinkit-yellow-app-icon.svg" alt="Blinkit Logo" className="w-full h-full object-contain" />
                            </div>
                        </div>
                    </div>

                    {/* BUS TRACKING API SYSTEM */}
                    <div className="group relative flex justify-center w-full md:w-auto z-30">
                        <h1
                            onClick={() => setSelectedProject("BUS TRACKING API SYSTEM")}
                            className="text-[#aba69a] hover:text-[#2c2b29] transition-colors duration-200 font-anton uppercase leading-[0.85] text-[32px] sm:text-[48px] md:text-[72px] lg:text-[96px] cursor-pointer text-center px-4"
                        >
                            BUS TRACKING API SYSTEM
                        </h1>
                        <div className="opacity-0 group-hover:opacity-100 pointer-events-none absolute left-0 md:-left-32 top-1/2 -translate-y-1/2 transition-opacity duration-500 z-20">
                            <div className="w-32 h-32 md:w-64 md:h-64 rounded-3xl shadow-2xl overflow-hidden relative rotate-[-2deg]">
                                <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=600" alt="City Bus" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>

                    {/* FULL STACK PORTFOLIO */}
                    <div className="group relative flex justify-center w-full md:w-auto z-20">
                        <h1
                            onClick={() => setSelectedProject("FULL STACK PORTFOLIO")}
                            className="text-[#b5b1a5] hover:text-[#2c2b29] transition-colors duration-200 font-anton uppercase leading-[0.85] text-[32px] sm:text-[48px] md:text-[72px] lg:text-[96px] cursor-pointer text-center px-4"
                        >
                            FULL STACK PORTFOLIO
                        </h1>
                        <div className="opacity-0 group-hover:opacity-100 pointer-events-none absolute right-0 md:-right-40 top-1/2 -translate-y-1/2 transition-opacity duration-500 z-0">
                            <div className="w-32 h-32 md:w-64 md:h-64 rounded-3xl shadow-2xl overflow-hidden relative rotate-[8deg]">
                                <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600" alt="Code Screenshot" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>


                </div>
            </div>

            {/* Project Details Modal Overlay */}
            <AnimatePresence>
                {selectedProject && projectDetails[selectedProject] && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.98 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-2 md:inset-6 bg-white z-[999] rounded-[30px] md:rounded-[40px] shadow-2xl overflow-y-auto overflow-x-hidden flex flex-col"
                    >
                        <button
                            onClick={() => setSelectedProject(null)}
                            className="absolute top-4 right-4 md:top-8 md:right-8 p-3 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors z-50 text-gray-500 hover:text-gray-900"
                        >
                            <X className="w-5 h-5 md:w-6 md:h-6" />
                        </button>

                        <div className="max-w-6xl mx-auto w-full px-6 py-16 md:py-24 flex flex-col items-center mt-12 md:mt-0">
                            <h1 className="font-anton uppercase text-5xl md:text-[100px] lg:text-[140px] text-[#2c2b29] leading-[0.85] text-center mb-6 md:mb-10 px-4">
                                {selectedProject}
                            </h1>
                            <p className="text-gray-500 text-center max-w-2xl text-sm md:text-xl md:leading-relaxed mb-16 md:mb-24 font-medium px-4">
                                {projectDetails[selectedProject].description}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 w-full px-4 mb-24">
                                {projectDetails[selectedProject].images.map((img, idx) => (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 + (idx * 0.1) }}
                                        key={idx}
                                        className={`w-full ${idx === 0 ? 'aspect-square md:aspect-[4/5]' : 'aspect-square'} rounded-[30px] md:rounded-[40px] overflow-hidden shadow-lg bg-gray-100 group`}
                                    >
                                        <img src={img} alt={`${selectedProject} preview ${idx + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
