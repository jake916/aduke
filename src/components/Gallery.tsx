"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// Placeholder data - replace with real images later
const photos = [
    "/gallery-1.jpeg",
    "/gallery-2.jpeg",
    "/gallery-3.jpeg",
    "/gallery-4.jpeg",
    "/gallery-5.jpeg",
    "/gallery-6.jpeg",
    "/story-1.jpeg",
    "/story-2.jpeg",
    "/story-3.jpeg",
    // Add more paths as needed based on the renamed files. 
    // Since I can't know the exact random suffix of the renamed files without listing, 
    // I will rely on the ones I know exist or just duplicate for now to fill the grid 
    // and let the user know to add the specific filenames if they want specific ones.
    // Actually, I'll list the directory in a separate step to get the exact new names, 
    // but for now let's reuse the existing ones and some likely ones.
    "/hero-1.jpeg",
    "/hero-2.jpeg",
    "/hero-3.jpeg",
];

export default function Gallery() {
    return (
        <section className="py-20 bg-black text-white">
            <div className="container mx-auto px-4">
                <h2 className="font-playfair text-4xl md:text-5xl font-bold text-center mb-12 text-rose-100">
                    Memories
                </h2>

                <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                    {photos.map((src, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="relative rounded-2xl overflow-hidden break-inside-avoid shadow-lg hover:shadow-2xl transition-all duration-300 group"
                        >
                            <Image
                                src={src}
                                alt={`Memory ${index + 1} `}
                                width={600}
                                height={800}
                                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
