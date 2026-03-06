"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import InteractiveCardStack from "@/components/InteractiveCardStack";
import Projects from "@/components/Projects";
import FloatingMenu from "@/components/FloatingMenu";
import FloatingThemeMenu from "@/components/FloatingThemeMenu";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  const { setTheme } = useTheme();

  return (
    <main>
      <FloatingMenu />
      <FloatingThemeMenu />

      <div className="min-h-[80vh] md:min-h-screen flex flex-col justify-between p-4 md:p-12 overflow-x-hidden">
        {/* BEGIN: Header Section */}
        <header className="flex flex-col items-center text-center space-y-1 mt-2 md:mt-0 text-tertiary transition-colors duration-300" data-purpose="navigation-header">
          <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase">Pune, India</span>
          <a className="text-[10px] md:text-xs font-medium tracking-wider hover:text-primary transition-colors" href="mailto:hello@pratham.design">adityamahale53@gmail.com</a>
        </header>
        {/* END: Header Section */}

        {/* BEGIN: Main Content */}
        <div className="flex-grow flex flex-col items-center justify-center py-6 md:py-12" data-purpose="hero-content">
          {/* Title */}
          <motion.h1
            initial={{ y: 150, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 150, damping: 10, delay: 0.1 }}
            className="text-condensed-bold text-[12.5vw] md:text-9xl uppercase mb-8 md:mb-12 select-none text-primary transition-colors duration-300 leading-none text-center px-4 whitespace-nowrap"
          >
            Aditya Mahale
          </motion.h1>

          <motion.div
            initial={{ y: 150, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 150, damping: 10, delay: 0.3 }}
            className="w-full flex justify-center"
          >
            <InteractiveCardStack />
          </motion.div>

          {/* Secondary Title */}
          <motion.div
            initial={{ y: 150, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 150, damping: 10, delay: 0.5 }}
            className="text-center text-secondary transition-colors duration-300 px-4 flex flex-col items-center" data-purpose="profession-title"
          >
            <h2 className="text-condensed-bold text-[8vw] md:text-6xl uppercase leading-none whitespace-nowrap overflow-hidden text-clip">
              SOFTWARE DEVELOPER
            </h2>
            <h2 className="text-condensed-bold text-[8vw] md:text-6xl uppercase leading-none whitespace-nowrap overflow-hidden text-clip mt-2">
              AI &amp; FULL STACK ENTHUSIAST
            </h2>
          </motion.div>
        </div>
        {/* END: Main Content */}

        {/* BEGIN: Footer Section */}
        <footer className="text-center mt-8 text-tertiary transition-colors duration-300" data-purpose="client-list">
          <p className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase max-w-2xl mx-auto leading-relaxed mb-4">
            I build intelligent systems, modern web applications, <br className="hidden md:block" />
            and AI-powered solutions that solve real-world problems.
          </p>

          <p className="text-[10px] md:text-sm font-black tracking-widest uppercase mb-6 opacity-80 text-center max-w-4xl mx-auto leading-loose px-4">
            PYTHON &bull; JAVA &bull; FLASK &bull; REACT &bull; MYSQL &bull; MACHINE LEARNING &bull; PYTORCH &bull; YOLO &bull; COMPUTER VISION &bull; REST API DEVELOPMENT
          </p>
          <div className="text-[8px] md:text-[10px] tracking-widest uppercase opacity-80 flex flex-col items-center gap-1">
            <span>Computer Engineering Student</span>
            <span>AVCOE Sangamner</span>
          </div>
        </footer>
        {/* END: Footer Section */}
      </div>

      {/* Projects Section */}
      <Projects />

      {/* About Section */}
      <About />

      {/* Contact Section */}
      <Contact />
    </main>
  );
}
