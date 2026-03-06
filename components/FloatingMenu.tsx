"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";

export default function FloatingMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Magnetic effect state for the whole button
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    // Stronger effect for the inner "face" to simulate the eye looking directly at the cursor
    const faceX = useTransform(springX, (val) => val * 1.5);
    const faceY = useTransform(springY, (val) => val * 1.5);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();

        // Calculate distance from center of button
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const distanceX = e.clientX - centerX;
        const distanceY = e.clientY - centerY;

        // Magnetic pull factor
        x.set(distanceX * 0.2);
        y.set(distanceY * 0.2);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <div className="fixed top-0 right-0 md:top-6 md:right-6 z-[100] flex flex-col items-end">
            {/* The Trigger Button Container */}
            <div
                ref={containerRef}
                className="w-20 h-20 flex items-center justify-center cursor-pointer relative"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
            >
                <motion.div
                    style={{ x: springX, y: springY }}
                    className="w-16 h-16 bg-foreground rounded-full flex items-center justify-center shadow-xl relative overflow-hidden transition-colors duration-300"
                >
                    {/* Inner Graphic (Face) tracking the cursor */}
                    <svg viewBox="0 0 100 100" className="w-12 h-12 text-background transition-colors duration-300">
                        {/* Static Outline */}
                        <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="4" />

                        {/* Moving face parts to simulate 'looking' */}
                        <motion.g style={{ x: faceX, y: faceY }}>
                            {/* Cap / Highlight */}
                            <path d="M 22 40 C 35 25, 65 25, 78 40" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                            <path d="M 12 42 C 35 25, 65 25, 88 42" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />

                            {/* Wavy hair on left */}
                            <path d="M 20 45 C 35 55, 8 70, 30 85 C 10 65, 8 50, 20 45" fill="currentColor" />

                            {/* Cloud / Nose */}
                            <circle cx="50" cy="54" r="5" fill="currentColor" />
                            <circle cx="56" cy="50" r="6" fill="currentColor" />
                            <circle cx="63" cy="51" r="4.5" fill="currentColor" />
                            <circle cx="68" cy="54" r="4" fill="currentColor" />
                            <rect x="50" y="54" width="18" height="5" fill="currentColor" />

                            {/* Eye / Hook element above cloud */}
                            <path d="M 52 42 Q 54 38 56 42" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                        </motion.g>
                    </svg>
                </motion.div>
            </div>

            {/* Dropdown Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="mt-2 py-6 px-10 bg-background border border-foreground/10 rounded-3xl shadow-2xl flex flex-col gap-6 min-w-[200px] transition-colors duration-300"
                    >
                        <a href="#" className="font-anton uppercase text-4xl text-secondary hover:text-primary transition-colors text-right" onClick={() => setIsOpen(false)}>Home</a>
                        <a href="#projects" className="font-anton uppercase text-4xl text-secondary hover:text-primary transition-colors text-right" onClick={() => setIsOpen(false)}>Projects</a>
                        <a href="#about" className="font-anton uppercase text-4xl text-secondary hover:text-primary transition-colors text-right" onClick={() => setIsOpen(false)}>About</a>
                        <a href="#contact" className="font-anton uppercase text-4xl text-secondary hover:text-primary transition-colors text-right" onClick={() => setIsOpen(false)}>Contact</a>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
