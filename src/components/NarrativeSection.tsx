"use client";

import { motion } from "framer-motion";

interface NarrativeSectionProps {
    children: string; // Expecting plain text with newlines for formatting
}

export default function NarrativeSection({ children }: NarrativeSectionProps) {
    // Split text by double newlines to get paragraphs
    const paragraphs = children.split('\n\n');

    return (
        <section className="py-20 px-6 bg-white dark:bg-black text-gray-800 dark:text-gray-200 flex justify-center">
            <div className="max-w-3xl w-full">
                <div className="prose prose-lg dark:prose-invert mx-auto space-y-8">
                    {paragraphs.map((paragraph, index) => (
                        <motion.p
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.1 }} // Stagger effect based on index 
                            viewport={{ once: true, amount: 0.3 }}
                            className={`font-serif text-xl md:text-2xl leading-relaxed text-justify text-gray-700 dark:text-gray-300 ${index === 0 ? "first-letter:text-5xl first-letter:font-bold first-letter:mr-3 first-letter:float-left first-letter:font-playfair" : ""
                                }`}
                        >
                            {paragraph}
                        </motion.p>
                    ))}

                    <div className="flex justify-center mt-12">
                        <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="h-px w-24 bg-rose-400"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
