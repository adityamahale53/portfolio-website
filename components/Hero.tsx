"use client";

import { motion } from "framer-motion";

const clients = [
    "Apple", "Amazon", "Adobe", "The New York Times",
    "ShakeShack", "Lululemon", "NPR", "Google", "Spotify", "Nike"
];

export default function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-12 pt-20 overflow-hidden">
            {/* Background Decorative Element */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand/20 blur-[120px] rounded-full poiner-events-none -z-10" />

            <div className="max-w-4xl w-full flex flex-col items-center text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-6"
                >
                    PRATHAM
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-xl md:text-3xl text-foreground/80 font-medium mb-12 max-w-2xl"
                >
                    Illustrator, Designer & Animator
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <a
                        href="#projects"
                        className="inline-flex items-center justify-center px-8 py-4 bg-foreground text-background font-semibold rounded-full hover:bg-brand hover:text-white transition-all transform hover:scale-105"
                    >
                        View Work
                    </a>
                </motion.div>
            </div>

            {/* Social Proof Footer */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute bottom-10 w-full overflow-hidden flex flex-col items-center gap-4 px-6"
            >
                <p className="text-sm font-semibold text-foreground/50 uppercase tracking-widest">
                    Clients Include
                </p>
                <div className="w-full max-w-5xl mx-auto flex flex-wrap justify-center gap-x-8 gap-y-4 text-foreground/60 font-medium">
                    {clients.map((client, i) => (
                        <span key={i} className="hover:text-foreground transition-colors cursor-default">
                            {client}
                        </span>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
