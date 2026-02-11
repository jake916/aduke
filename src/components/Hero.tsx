"use client";

import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Heart } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const endearments = [
    "My Love",
    "Aduke",
    "Obim",
    "Ola'm",
    "My Baby",
    "My Darling",
];

const backgroundImages = [
    "/hero-1.jpeg",
    "/hero-2.jpeg",
    "/hero-3.jpeg",
    "/hero-4.jpeg",
    "/hero-5.jpeg"
];

export default function Hero() {
    const [index, setIndex] = useState(0);
    const [bgIndex, setBgIndex] = useState(0);
    const containerRef = useRef<HTMLElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.8]);
    const y = useTransform(scrollYProgress, [0, 0.8], [0, 100]);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % endearments.length);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const timer = setInterval(() => {
            setBgIndex((prev) => (prev + 1) % backgroundImages.length);
        }, 5000); // Change background every 5 seconds
        return () => clearInterval(timer);
    }, []);

    return (
        <section ref={containerRef} className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black sticky top-0">
            <motion.div style={{ opacity, scale, y }} className="w-full h-full flex flex-col items-center justify-center">
                {/* Background Image Slider */}
                <div className="absolute inset-0 w-full h-full">
                    <AnimatePresence mode="popLayout">
                        <motion.div
                            key={bgIndex}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.5 }}
                            className="absolute inset-0 w-full h-full"
                        >
                            {/* Fallback color while loading */}
                            <div className="absolute inset-0 bg-gray-900" />
                            <Image
                                src={backgroundImages[bgIndex]}
                                alt="Background Memory"
                                fill
                                className="object-cover opacity-60"
                                priority
                            />
                            {/* Gradient Overlay for Text Readability */}
                            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/60" />
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Main Content */}
                <div className="z-10 text-center px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <Heart className="w-16 h-16 text-rose-500 mx-auto mb-6 fill-current animate-pulse" />
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 drop-shadow-lg"
                    >
                        Happy Birthday <br />
                        <span className="text-rose-400 inline-block min-w-[300px]">
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.5 }}
                                    className="block"
                                >
                                    {endearments[index]}
                                </motion.span>
                            </AnimatePresence>
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="font-inter text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto drop-shadow-md"
                    >
                        Today is all about you. A celebration of your smile, your heart, and everything that makes you amazing.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1 }}
                        className="mt-12"
                    >
                        <div className="animate-bounce">
                            <span className="text-sm font-medium tracking-widest uppercase text-gray-300 drop-shadow-sm">Scroll to begin</span>
                            <div className="w-1 h-12 bg-rose-500 mx-auto mt-4 rounded-full shadow-lg shadow-rose-500/50" />
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}
