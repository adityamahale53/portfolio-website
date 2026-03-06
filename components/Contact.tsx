"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Instagram, Twitter, Github, Linkedin } from "lucide-react";

export default function Contact() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Track scroll progress exclusively within this section
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end end"] // Animation occurs as the section enters the screen and reaches the bottom
    });

    // Scale the text up dramatically as we scroll down into the section
    // Starts at 0.5 size and grows to 1.1x normal size
    const scale = useTransform(scrollYProgress, [0, 1], [0.5, 1.1]);

    return (
        <section
            ref={containerRef}
            id="contact"
            className="pt-16 pb-8 px-6 md:pt-24 md:px-12 bg-[#cccaca] min-h-[50vh] md:min-h-[80vh] flex flex-col relative overflow-hidden transition-colors duration-300"
        >
            {/* Massive Scaling Text Container */}
            <div className="flex-grow flex items-center justify-center overflow-hidden w-full relative z-10 pt-16">
                <motion.h1
                    style={{ scale }}
                    className="font-anton uppercase text-[25vw] leading-none text-white select-none whitespace-nowrap text-center origin-center"
                >
                    CONTACT
                </motion.h1>
            </div>

            {/* Bottom Footer Details */}
            <div className="mt-auto flex flex-col items-center space-y-4 pt-16 relative z-20">
                <a
                    href="mailto:adityamahale53@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-anton text-sm md:text-base tracking-widest uppercase text-[#2c2b29] hover:opacity-70 transition-opacity"
                >
                    adityamahale53@gmail.com
                </a>

                <div className="flex flex-row flex-wrap justify-center items-center gap-4 md:gap-8 mt-4">
                    <a href="https://www.instagram.com/aditya_mahale412?igsh=MWRrOXhkYWpqeWhldQ==" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-anton text-xs md:text-sm tracking-widest uppercase text-[#2c2b29] hover:opacity-70 transition-opacity">
                        <Instagram className="w-4 h-4" /> INSTAGRAM
                    </a>
                    <a href="https://x.com/adityamahale53" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-anton text-xs md:text-sm tracking-widest uppercase text-[#2c2b29] hover:opacity-70 transition-opacity">
                        <Twitter className="w-4 h-4" /> X
                    </a>
                    <a href="https://github.com/adityamahale53" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-anton text-xs md:text-sm tracking-widest uppercase text-[#2c2b29] hover:opacity-70 transition-opacity">
                        <Github className="w-4 h-4" /> GITHUB
                    </a>
                    <a href="https://www.linkedin.com/in/aditya-mahale-2896ab387?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-anton text-xs md:text-sm tracking-widest uppercase text-[#2c2b29] hover:opacity-70 transition-opacity">
                        <Linkedin className="w-4 h-4" /> LINKEDIN
                    </a>
                </div>

                <div className="pt-8 text-[8px] md:text-[10px] tracking-[0.2em] font-bold text-white/70 uppercase">
                    ALL RIGHTS RESERVED 2026 ADITYA MAHALE
                </div>
            </div>
        </section>
    );
}
