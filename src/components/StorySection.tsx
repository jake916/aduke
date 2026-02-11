"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface StorySectionProps {
    title: string;
    description: string;
    imageSrc?: string;
    videoSrc?: string;
    imageAlt?: string;
    isReversed?: boolean; // To alternate layout
    isFullScreen?: boolean; // For full-screen background video/image
}

export default function StorySection({
    title,
    description,
    imageSrc,
    videoSrc,
    imageAlt = "Story media",
    isReversed = false,
    isFullScreen = false,
}: StorySectionProps) {
    if (isFullScreen) {
        return (
            <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black text-white py-24">
                {/* Full Screen Background Media */}
                <div className="absolute inset-0 w-full h-full pointer-events-none">
                    {videoSrc ? (
                        <video
                            src={videoSrc}
                            className="absolute inset-0 w-full h-full object-cover opacity-50"
                            autoPlay
                            muted
                            loop
                            playsInline
                        />
                    ) : (
                        imageSrc && (
                            <Image
                                src={imageSrc}
                                alt={imageAlt}
                                fill
                                className="object-cover opacity-50"
                            />
                        )
                    )}
                    {/* Overlay for readability - Made darker for better contrast */}
                    <div className="absolute inset-0 bg-black/60" />
                </div>

                {/* Content Overlay */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative z-10 container mx-auto px-6 text-center"
                >
                    <h2 className="font-playfair text-5xl md:text-7xl font-bold mb-12 drop-shadow-lg text-rose-100/90">
                        {title}
                    </h2>
                    {description && (
                        <div className="max-w-4xl mx-auto bg-black/40 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl">
                            <p className="font-inter text-lg md:text-xl leading-relaxed text-gray-100 whitespace-pre-line text-justify tracking-wide">
                                {description}
                            </p>
                        </div>
                    )}
                </motion.div>
            </section>
        );
    }

    return (
        <section className="min-h-[80vh] flex items-center justify-center py-20 overflow-hidden">
            <div className={`container mx-auto px-6 flex flex-col md:flex-row items-center gap-12 ${isReversed ? "md:flex-row-reverse" : ""}`}>

                {/* Text Side */}
                <motion.div
                    initial={{ opacity: 0, x: isReversed ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="flex-1 text-center md:text-left"
                >
                    <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6">
                        {title}
                    </h2>
                    <p className="font-inter text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                        {description}
                    </p>
                </motion.div>

                {/* Media Side */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: isReversed ? -3 : 3 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="flex-1 relative"
                >
                    <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                        {/* Fallback/Placeholder if image/video fails or is empty, utilizing a gray bg */}
                        <div className="absolute inset-0 bg-gray-200 dark:bg-gray-800 animate-pulse" />

                        {videoSrc ? (
                            <video
                                src={videoSrc}
                                className="absolute inset-0 w-full h-full object-cover"
                                autoPlay
                                muted
                                loop
                                playsInline
                            />
                        ) : (
                            imageSrc && (
                                <Image
                                    src={imageSrc}
                                    alt={imageAlt}
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-700"
                                />
                            )
                        )}
                    </div>
                    {/* Decorative Elements */}
                    <div className={`absolute -z-10 -bottom-10 w-40 h-40 bg-rose-200 dark:bg-rose-900 rounded-full blur-3xl ${isReversed ? "-right-10" : "-left-10"}`} />
                </motion.div>

            </div>
        </section>
    );
}
