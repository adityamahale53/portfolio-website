"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useState, useEffect } from "react";

const cards = [
    {
        id: 1,
        type: "image",
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZVATt-Z4WbBvvKPC6jH4XBvnK8tGPirLGzeJ8oWpE_wtQU4DSKv0bPc_Q8aP5QULs2_f9gfjNWekssE1EJBusNGhf2BdbCGCSJDJVHMDXNlkFcZXqixtMDIPva6k7I_QZw_HPqlU5buGCshqHnau62a7HTcgyB1vMTf5WdATG9LEpSt6jJ41Yii63twGex-G9KPXL_AueFuCBJdHlZwdHvJTT75iy5hwpK8PbxBRn51_cE4HlR8iD0Kc4kvSmaiogZoQhWNEHCw",
        bg: "bg-[#a6f642]",
        rotation: -10,
        scale: 0.9,
        opacity: 0.9,
        xOffset: -150,
        yOffset: 20,
        zIndex: 10,
        parallaxFactor: 50,
    },
    {
        id: 2,
        type: "image",
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtNZVFHgDr2hvFn8nC9ZZU-EPhhQx9dpUMYWRf5KJLdb3ufqayW8Hetl-jsENv87oMFOFlGISqclG5OKkXPutUJesYEwXu-L5YP8sPCX2H9MQqVcqEZ1FwxXWAodG34x6h3S7vqGuwdKPGFcXlYN1-9s2HSwXqCQWL7YI8OYB4ikTMMU5UoRmcxhUCRz-xozmJoFqYJV9IoO92-AI1_0XrA07YZdMYrxY-Q3xm0SOC4B2lh3sRzOJb7DzQTQxF9_F_7mn5LQg1_Q",
        bg: "bg-[#0d59f2]",
        rotation: -4,
        scale: 0.95,
        opacity: 0.95,
        xOffset: -50,
        yOffset: -10,
        zIndex: 20,
        parallaxFactor: 100,
    },
    {
        id: 3,
        type: "image",
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBDNU5sxOdUMUi0Q_Z44z0ZENk8wha5bHmEXTea_fh5ftEpHv2gTZ_d542X6dmatDcfFU570mu9OZNyO7HQYza9vyRiqSk6pdu79sXTIlRnY5abEmADAfLb8LHvviEgcveRRxudbEUfNXatoaqWjRY4yretpFzLgrgASP1U-boUBQgoteb1RYTfXLx60lGOTthxPVRFMaysYxmyy7Fm7ghUXK93a9pahF4vrl9Nxe2eK0XHpuH04km2tFdiITPxgJuLTFKSFseHTQ",
        bg: "bg-[#e2f144]",
        rotation: 4,
        scale: 1,
        opacity: 1,
        xOffset: 50,
        yOffset: 0,
        zIndex: 30,
        parallaxFactor: 150,
    },
    {
        id: 4,
        type: "image",
        src: "/images/profile.jpg",
        bg: "bg-transparent",
        rotation: 8,
        scale: 1.05,
        opacity: 1,
        xOffset: 150,
        yOffset: -20,
        zIndex: 40,
        parallaxFactor: 220,
        aspectRatio: "1/1",
    }
];

export default function InteractiveCardStack() {
    const [isHovered, setIsHovered] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize(); // Check on mount
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Mobile factor to mathematically shrink the spread distance of the cards
    const spreadMultiplier = isMobile ? 0.45 : 1;

    // Motion values for the top 3D interactive card
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Dampen the motion values for smooth 3D tilting
    // Reduced damping and increased stiffness makes the cards "shake/bounce" more elastically
    const springConfig = { damping: 10, stiffness: 200 };
    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [35, -35]), springConfig);
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-35, 35]), springConfig);

    // Map mouse movement to physical translation for the parallax effect
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        // Calculate mouse position relative to card center (normalized -0.5 to 0.5)
        const normalizedX = (e.clientX - rect.left) / width - 0.5;
        const normalizedY = (e.clientY - rect.top) / height - 0.5;

        mouseX.set(normalizedX);
        mouseY.set(normalizedY);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <div
            className="relative w-full max-w-[450px] md:max-w-[700px] h-[200px] md:h-[300px] flex items-center justify-center mb-16"
            data-purpose="portfolio-preview-stack"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
        >
            {cards.map((card, index) => {
                const isTopCard = index === cards.length - 1;

                const computedXOffset = card.xOffset * spreadMultiplier;
                const computedYOffset = card.yOffset * spreadMultiplier;

                // Individual parallax transforms calculated per card iteration
                // The background cards move slightly slower since their multiplier is smaller
                const dynamicX = useTransform(springX, val => val * card.parallaxFactor + computedXOffset);
                const dynamicY = useTransform(springY, val => val * card.parallaxFactor + computedYOffset);

                return (
                    <motion.div
                        key={card.id}

                        // Continuous float animation overlay with increased range
                        animate={{
                            y: [0, -30, 0],
                        }}
                        transition={{
                            duration: 6 + index % 3, // Stagger float durations slightly
                            ease: "easeInOut",
                            repeat: Infinity,
                            repeatType: "reverse",
                        }}

                        style={{
                            position: "absolute",
                            width: isMobile ? "45%" : "35%",
                            aspectRatio: card.aspectRatio || "1/1",
                            zIndex: card.zIndex,
                            x: isHovered ? dynamicX : computedXOffset,
                            y: isHovered ? dynamicY : computedYOffset,
                            scale: card.scale,
                            rotate: card.rotation,
                            opacity: card.opacity,

                            // Apply the 3D tilt perspective purely to the top card when hovered
                            ...(isTopCard && isHovered ? {
                                perspective: 1000,
                                rotateX,
                                rotateY,
                            } : {})
                        }}
                        className={`rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 ease-out preserve-3d ${card.bg}`}
                    >
                        {card.type === "image" && card.src ? (
                            // Using standard img tag per previous constraints with the Google Content URL
                            <img
                                alt={`Illustration ${card.id}`}
                                className="w-full h-full object-cover pointer-events-none"
                                src={card.src}
                            />
                        ) : (
                            <div className="p-4 flex flex-col items-center justify-center h-full text-center pointer-events-none">
                                <span className="text-[10px] uppercase font-bold text-gray-400 mb-1">The place to</span>
                                <span className="text-xl md:text-2xl font-impact leading-none text-pink-600" style={{ fontFamily: "'Impact', sans-serif" }}>
                                    Work, Play, Shop, Relax, Eat.
                                </span>
                            </div>
                        )}
                    </motion.div>
                );
            })}
        </div>
    );
}
