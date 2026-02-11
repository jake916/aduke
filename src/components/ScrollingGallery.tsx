"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const galleryImages = [
    "/gallery-1.jpeg",
    "/gallery-2.jpeg",
    "/gallery-3.jpeg",
    "/gallery-4.jpeg",
    "/gallery-5.jpeg",
    "/gallery-6.jpeg",
    "/story-1.jpeg",
    "/story-2.jpeg",
    "/story-3.jpeg",
    "/hero-1.jpeg",
    "/hero-2.jpeg",
    "/hero-3.jpeg",
];

export default function ScrollingGallery() {
    return (
        <section className="py-20 bg-black overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10 pointer-events-none" />

            <div className="flex">
                <motion.div
                    className="flex gap-4 pr-4"
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 60,
                        ease: "linear",
                        repeat: Infinity,
                    }}
                    style={{ width: "max-content" }}
                >
                    {/* Double the images to create seamless loop */}
                    {[...galleryImages, ...galleryImages].map((src, index) => (
                        <div
                            key={index}
                            className="relative w-[300px] h-[400px] flex-shrink-0 rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500"
                        >
                            <Image
                                src={src}
                                alt={`Gallery image ${index}`}
                                fill
                                className="object-cover"
                            />
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
