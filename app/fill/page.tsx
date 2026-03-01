"use client";

import { useState, useEffect } from "react";
import { useVocabulary } from "@/context/VocabularyContext";
import { ArrowRight, Home, RefreshCw, Sparkles } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Word } from "@/types";

export default function FillBlankPage() {
    const { words } = useVocabulary();
    // Filter words that have examples
    const validWords = words.filter(w => w.example && w.example.trim() !== "");

    const [shuffledWords, setShuffledWords] = useState<Word[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [options, setOptions] = useState<string[]>([]);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [score, setScore] = useState(0);

    // Initialize game
    useEffect(() => {
        setShuffledWords([...validWords].sort(() => Math.random() - 0.5));
        setScore(0);
        setCurrentIndex(0);
    }, [words]);

    // Generate options when current word changes
    useEffect(() => {
        if (shuffledWords.length > 0 && currentIndex < shuffledWords.length) {
            const currentWord = shuffledWords[currentIndex];
            const otherWords = words.filter(w => w.term !== currentWord.term);

            // Get 3 random distractors
            const distractors = [...otherWords]
                .sort(() => Math.random() - 0.5)
                .slice(0, 3)
                .map(w => w.term);

            // Combine and shuffle
            const allOptions = [currentWord.term, ...distractors]
                .sort(() => Math.random() - 0.5);

            setOptions(allOptions);
            setSelectedOption(null);
            setIsCorrect(null);
        }
    }, [currentIndex, shuffledWords, words]);

    const handleOptionClick = (option: string) => {
        if (selectedOption) return; // Prevent multiple clicks

        const currentWord = shuffledWords[currentIndex];
        const correct = option === currentWord.term;

        setSelectedOption(option);
        setIsCorrect(correct);

        if (correct) {
            setScore(s => s + 1);
        }
    };

    const handleNext = () => {
        setCurrentIndex(prev => prev + 1);
    };

    const handleRetry = () => {
        setShuffledWords([...validWords].sort(() => Math.random() - 0.5));
        setCurrentIndex(0);
        setScore(0);
        setSelectedOption(null);
        setIsCorrect(null);
    };

    const getMaskedSentence = (sentence: string, term: string) => {
        const regex = new RegExp(term, "gi");
        const parts = sentence.split(regex);
        // Returns an array of alternating text and the masked term
        return { parts, term };
    };

    if (validWords.length === 0) {
        return (
            <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 text-center space-y-4">
                <p className="text-slate-400">Chưa có từ vựng nào có ví dụ câu (example).</p>
                <Link href="/import" className="text-blue-400 hover:text-blue-300 font-semibold px-4 py-2 bg-slate-900 rounded-lg">Thêm từ vựng</Link>
            </div>
        );
    }

    if (currentIndex >= shuffledWords.length && shuffledWords.length > 0) {
        return (
            <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-slate-900 border border-slate-800 p-8 rounded-2xl text-center space-y-6 shadow-2xl max-w-md w-full"
                >
                    <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mx-auto flex items-center justify-center shadow-lg shadow-orange-500/20">
                        <Sparkles size={40} className="text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-white">Hoàn thành!</h2>
                    <div className="text-6xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                        {score}/{validWords.length}
                    </div>
                    <p className="text-slate-400">Câu trả lời đúng</p>
                    <div className="flex gap-4 justify-center pt-4">
                        <Link href="/" className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors font-semibold">
                            Trang chủ
                        </Link>
                        <button onClick={handleRetry} className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition-colors flex items-center gap-2 font-semibold shadow-lg shadow-blue-500/20">
                            <RefreshCw size={18} /> Chơi lại
                        </button>
                    </div>
                </motion.div>
            </div>
        );
    }

    const currentWord = shuffledWords[currentIndex];

    // Safe check if render happens before effect
    if (!currentWord) return null;

    const { parts } = getMaskedSentence(currentWord.example!, currentWord.term);

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 flex flex-col items-center">
            <header className="w-full max-w-4xl flex justify-between items-center mb-8 md:mb-12">
                <div className="flex items-center gap-4">
                    <div className="p-2 bg-slate-800 rounded-lg">
                        <Sparkles size={20} className="text-yellow-400" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-yellow-200 to-orange-400 bg-clip-text text-transparent">
                            Điền Từ
                        </h1>
                        <span className="text-xs text-slate-500 font-mono">
                            {currentIndex + 1} / {validWords.length}
                        </span>
                    </div>
                </div>
                <Link href="/" className="text-slate-400 hover:text-white transition-all p-2 rounded-full hover:bg-slate-800">
                    <Home size={24} />
                </Link>
            </header>

            <div className="w-full max-w-4xl flex-1 flex flex-col items-center justify-center gap-8 md:gap-12 pb-8">
                {/* Question Card */}
                <motion.div
                    key={currentIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="w-full text-center space-y-6"
                >
                    <div className="relative bg-gradient-to-br from-slate-900 to-slate-900/50 p-8 md:p-12 rounded-3xl border border-slate-800 shadow-2xl backdrop-blur-xl overflow-hidden">
                        {/* Decorative background blobs */}
                        <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                        <div className="absolute bottom-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

                        <p className="text-2xl md:text-4xl font-medium text-slate-200 leading-relaxed max-w-3xl mx-auto">
                            {parts.map((part, i) => (
                                <span key={i}>
                                    {part}
                                    {i < parts.length - 1 && (
                                        <span className={`inline-block min-w-[3ch] border-b-4 px-2 transition-colors duration-300 font-bold
                                            ${selectedOption
                                                ? (isCorrect ? "border-green-500 text-green-400" : "border-red-500 text-red-400")
                                                : "border-slate-600 text-transparent"
                                            }
                                        `}>
                                            {selectedOption ? currentWord.term : "____"}
                                        </span>
                                    )}
                                </span>
                            ))}
                        </p>
                        <p className="mt-6 text-slate-500 text-lg">({currentWord.definition})</p>
                    </div>
                </motion.div>

                {/* Options Grid */}
                <div className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-4">
                    {options.map((option, idx) => {
                        const isSelected = selectedOption === option;
                        const isTarget = option === currentWord.term;

                        // Determine button style based on state
                        let buttonStyle = "bg-slate-800/50 hover:bg-slate-800 border-slate-700 text-slate-200";
                        if (selectedOption) {
                            if (isTarget) {
                                buttonStyle = "bg-green-500/20 border-green-500 text-green-400"; // Always highlight correct answer
                            } else if (isSelected && !isCorrect) {
                                buttonStyle = "bg-red-500/20 border-red-500 text-red-400"; // Highlight wrong selection
                            } else {
                                buttonStyle = "bg-slate-900/30 border-slate-800 text-slate-600 opacity-50"; // Dim others
                            }
                        }

                        return (
                            <motion.button
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.1 }}
                                onClick={() => handleOptionClick(option)}
                                disabled={!!selectedOption}
                                className={`
                                    relative p-6 rounded-2xl border-2 text-lg font-bold transition-all duration-300
                                    flex items-center justify-center text-center shadow-lg
                                    ${buttonStyle}
                                    ${!selectedOption && "hover:scale-[1.02] hover:shadow-xl hover:border-slate-500 active:scale-95"}
                                `}
                            >
                                {option}
                            </motion.button>
                        );
                    })}
                </div>

                {/* Next Button Container */}
                <div className="h-20 flex items-center justify-center w-full">
                    <AnimatePresence>
                        {selectedOption && (
                            <motion.button
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: 10, opacity: 0 }}
                                onClick={handleNext}
                                className={`
                                    px-12 py-4 rounded-xl font-bold text-white text-lg shadow-xl flex items-center gap-3 transition-transform hover:scale-105 active:scale-95
                                    ${isCorrect ? "bg-green-600 hover:bg-green-500 shadow-green-900/30" : "bg-slate-700 hover:bg-slate-600 shadow-slate-900/30"}
                                `}
                            >
                                {isCorrect ? "Chính xác! Tiếp tục" : "Tiếc quá! Tiếp tục"} <ArrowRight size={24} />
                            </motion.button>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
