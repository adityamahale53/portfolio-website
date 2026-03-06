"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Navigation() {
    const { setTheme, resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <header className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-background/80 backdrop-blur-md border-b border-foreground/10 h-16">
                <div className="font-bold text-xl tracking-tight">PRATHAM.</div>
            </header>
        );
    }

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="fixed top-0 w-full z-50 px-6 md:px-12 py-4 flex justify-between items-center bg-background/80 backdrop-blur-md border-b border-foreground/10"
        >
            <div className="font-bold text-xl tracking-tight cursor-default">
                PRATHAM.
            </div>

            <nav className="flex items-center gap-6">
                <a href="#projects" className="text-sm font-medium hover:text-brand transition-colors">
                    Projects
                </a>
                <a href="mailto:hello@pratham.design" className="text-sm font-medium hover:text-brand transition-colors">
                    Contact
                </a>
                <button
                    onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                    className="p-2 rounded-full hover:bg-foreground/5 transition-colors"
                    aria-label="Toggle theme"
                >
                    {resolvedTheme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
                </button>
            </nav>
        </motion.header>
    );
}
