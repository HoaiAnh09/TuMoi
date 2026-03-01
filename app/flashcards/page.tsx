"use client";

import { useState } from "react";
import { useVocabulary } from "@/context/VocabularyContext";
import { MoveLeft, MoveRight, RotateCcw, Home } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function FlashcardsPage() {
    const { words } = useVocabulary();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);

    const currentWord = words[currentIndex];

    const handleNext = () => {
        setIsFlipped(false);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % words.length);
        }, 200);
    };

    const handlePrev = () => {
        setIsFlipped(false);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev - 1 + words.length) % words.length);
        }, 200);
    };

    if (words.length === 0) {
        return (
            <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4">
                <p className="text-xl mb-4 text-slate-400">Chưa có từ vựng nào.</p>
                <Link
                    href="/import"
                    className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg transition-colors"
                >
                    Nhập từ ngay
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 p-8 flex flex-col items-center">
            <header className="w-full max-w-2xl flex justify-between items-center mb-12">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-400 to-emerald-500 bg-clip-text text-transparent">
                    Flashcards
                </h1>
                <Link href="/" className="text-slate-400 hover:text-white transition-all p-2 rounded-full hover:bg-slate-800">
                    <Home size={24} />
                </Link>
            </header>

            <div className="relative w-full max-w-md h-80 perspective-1000 group cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
                <motion.div
                    className="w-full h-full relative preserve-3d"
                    initial={false}
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                    style={{ transformStyle: "preserve-3d" }}
                >
                    {/* Front */}
                    <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl flex items-center justify-center p-8 shadow-2xl">
                        <h2 className="text-4xl font-bold text-center text-white">{currentWord.term}</h2>
                        <div className="absolute bottom-4 text-slate-500 text-sm">Chạm để lật</div>
                    </div>

                    {/* Back */}
                    <div
                        className="absolute inset-0 backface-hidden bg-gradient-to-br from-indigo-900 to-slate-900 border border-indigo-700 rounded-2xl flex items-center justify-center p-8 shadow-2xl"
                        style={{ transform: "rotateY(180deg)" }}
                    >
                        <h2 className="text-3xl font-medium text-center text-indigo-100">{currentWord.definition}</h2>
                    </div>
                </motion.div>
            </div>

            <div className="flex items-center gap-8 mt-12">
                <button
                    onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                    className="p-4 bg-slate-800 rounded-full hover:bg-slate-700 text-slate-200 transition-all hover:scale-110 active:scale-95 shadow-lg border border-slate-700"
                >
                    <MoveLeft size={24} />
                </button>

                <span className="text-slate-400 font-mono">
                    {currentIndex + 1} / {words.length}
                </span>

                <button
                    onClick={(e) => { e.stopPropagation(); handleNext(); }}
                    className="p-4 bg-slate-800 rounded-full hover:bg-slate-700 text-slate-200 transition-all hover:scale-110 active:scale-95 shadow-lg border border-slate-700"
                >
                    <MoveRight size={24} />
                </button>
            </div>
        </div>
    );
}
