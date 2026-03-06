"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Palette } from "lucide-react";

export default function FloatingThemeMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const [hasMounted, setHasMounted] = useState(false);
    const { theme, setTheme } = useTheme();

    // Prevent hydration mismatch
    useEffect(() => {
        setHasMounted(true);
    }, []);

    if (!hasMounted) return null;

    // The available theme colors mapped to their exact data-theme tag in globals.css
    const themeOptions = [
        { id: "orange", color: "bg-[#f0e3ce]", label: "Light" }, // 'orange' theme is the white-ish beige
        { id: "light", color: "bg-[#0d59f2]", label: "Blue" },    // 'light' theme is the bright blue
        { id: "green", color: "bg-[#2eb962]", label: "Green" },
        { id: "purple", color: "bg-[#3e0b5c]", label: "Purple" },
    ];

    return (
        <div
            className="fixed bottom-0 right-0 md:bottom-8 md:right-8 z-[100] w-24 h-24 flex items-center justify-center isolate"
            data-purpose="magnetic-theme-toggle"
        >
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }} // Exponential ease out
                        className="absolute w-[200px] h-[200px] bottom-4 right-4 -z-10 pointer-events-none"
                    >
                        {/* Circular Fan Container */}
                        <div className="relative w-full h-full">
                            {themeOptions.map((option, i) => {
                                // Calculate position on an arc (-90deg to -180deg quadrant since we are in bottom right)
                                const angle = -Math.PI / 2 - (Math.PI / 2 / (themeOptions.length - 1)) * i;
                                const radius = 80; // Distance from center button

                                const deltaX = Math.cos(angle) * radius;
                                const deltaY = Math.sin(angle) * radius;

                                return (
                                    <motion.button
                                        key={option.id}
                                        onClick={() => {
                                            setTheme(option.id);
                                            setIsOpen(false);
                                        }}
                                        initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
                                        animate={{
                                            opacity: 1,
                                            x: deltaX,
                                            y: deltaY,
                                            scale: 1
                                        }}
                                        exit={{ opacity: 0, x: 0, y: 0, scale: 0 }}
                                        whileTap={{ scale: 0.8 }}
                                        whileHover={{ scale: 1.15 }}
                                        transition={{
                                            // Stagger the pop out animation from inner to outer
                                            delay: i * 0.05,
                                            type: "spring",
                                            stiffness: 300,
                                            damping: 20
                                        }}
                                        className={`absolute bottom-6 right-6 w-12 h-12 rounded-full shadow-xl pointer-events-auto cursor-pointer border-2 border-transparent transition-colors ${option.color} ${theme === option.id ? 'ring-4 ring-offset-2 ring-primary' : ''}`}
                                        aria-label={`Switch to ${option.label} theme`}
                                    />
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.8 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="w-16 h-16 rounded-full bg-[#f16f1a] flex items-center justify-center shadow-lg"
                aria-label="Toggle Theme Menu"
            >
                <Palette className="text-white w-8 h-8" />
            </motion.button>
        </div>
    );
}
