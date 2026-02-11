"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function BackgroundMusic() {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        // Attempt to play on mount
        const playAudio = async () => {
            if (audioRef.current) {
                try {
                    await audioRef.current.play();
                    setIsPlaying(true);
                } catch (err) {
                    console.log("Autoplay prevented:", err);
                    setIsPlaying(false);
                }
            }
        };

        playAudio();

        // Add event listener for user interaction to trigger play if autoplay failed
        const handleUserInteraction = () => {
            if (audioRef.current && audioRef.current.paused) {
                audioRef.current.play().then(() => setIsPlaying(true)).catch(e => console.error(e));
            }
            // Remove listeners once played
            window.removeEventListener('click', handleUserInteraction);
            window.removeEventListener('keydown', handleUserInteraction);
        };

        window.addEventListener('click', handleUserInteraction);
        window.addEventListener('keydown', handleUserInteraction);

        return () => {
            window.removeEventListener('click', handleUserInteraction);
            window.removeEventListener('keydown', handleUserInteraction);
        }
    }, []);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
            <AnimatePresence>
                {!isPlaying && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.8 }}
                        className="bg-white/90 dark:bg-black/90 backdrop-blur text-rose-500 px-4 py-2 rounded-2xl shadow-xl border border-rose-100 dark:border-rose-900 flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform"
                        onClick={togglePlay}
                    >
                        <span className="font-playfair font-medium">Play me</span>
                        <span className="animate-bounce">🎵</span>
                    </motion.div>
                )}
            </AnimatePresence>

            <audio
                ref={audioRef}
                src="/Love_Someone_-_Lukas_Graham_Timothy_Loo_(mp3.pm).mp3"
                loop
            />
            <button
                onClick={togglePlay}
                className="bg-white/80 dark:bg-black/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:scale-110 transition-transform duration-300 text-rose-500"
                aria-label={isPlaying ? "Mute background music" : "Play background music"}
            >
                {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
            </button>
        </div>
    );
}
