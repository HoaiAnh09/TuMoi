"use client";

import { useState, useEffect, useRef } from "react";
import { useVocabulary } from "@/context/VocabularyContext";
import { Check, X, ArrowRight, Home, RefreshCw } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function QuizPage() {
    const { words } = useVocabulary();
    const [shuffledWords, setShuffledWords] = useState(words);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answer, setAnswer] = useState("");
    const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle");
    const [score, setScore] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        setShuffledWords([...words].sort(() => Math.random() - 0.5));
    }, [words]);

    const currentWord = shuffledWords[currentIndex];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (status !== "idle") return;

        if (answer.trim().toLowerCase() === currentWord.term.toLowerCase()) {
            setStatus("correct");
            setScore(s => s + 1);
        } else {
            setStatus("wrong");
        }
    };

    const handleNext = () => {
        setAnswer("");
        setStatus("idle");
        setCurrentIndex(prev => prev + 1);
        inputRef.current?.focus();
    };

    const handleRetry = () => {
        setShuffledWords([...words].sort(() => Math.random() - 0.5));
        setCurrentIndex(0);
        setScore(0);
        setAnswer("");
        setStatus("idle");
    };

    if (words.length === 0) {
        return (
            <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
                <Link href="/import" className="text-blue-400 hover:text-blue-300">Cần nhập từ trước</Link>
            </div>
        );
    }

    if (currentIndex >= shuffledWords.length) {
        return (
            <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-slate-900 border border-slate-800 p-8 rounded-2xl text-center space-y-6 shadow-2xl"
                >
                    <h2 className="text-3xl font-bold text-white">Hoàn thành!</h2>
                    <div className="text-6xl font-black bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                        {score}/{words.length}
                    </div>
                    <p className="text-slate-400">Câu trả lời đúng</p>
                    <div className="flex gap-4 justify-center">
                        <Link href="/" className="px-6 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
                            Trang chủ
                        </Link>
                        <button onClick={handleRetry} className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 transition-colors flex items-center gap-2">
                            <RefreshCw size={18} /> Chơi lại
                        </button>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 p-8 flex flex-col items-center">
            <header className="w-full max-w-2xl flex justify-between items-center mb-12">
                <div className="flex items-center gap-4">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                        Quiz
                    </h1>
                    <span className="bg-slate-800 px-3 py-1 rounded-full text-sm font-mono text-slate-400">
                        {currentIndex + 1}/{words.length}
                    </span>
                </div>
                <Link href="/" className="text-slate-400 hover:text-white transition-all p-2 rounded-full hover:bg-slate-800">
                    <Home size={24} />
                </Link>
            </header>

            <div className="w-full max-w-2xl flex-1 flex flex-col items-center justify-center space-y-8">
                <div className="text-center space-y-2">
                    <h3 className="text-slate-500 text-lg uppercase tracking-wider font-semibold">Định nghĩa</h3>
                    <p className="text-2xl md:text-4xl font-medium text-white">{currentWord.definition}</p>
                </div>

                <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
                    <div className="relative">
                        <input
                            ref={inputRef}
                            type="text"
                            value={answer}
                            onChange={(e) => setAnswer(e.target.value)}
                            disabled={status !== "idle"}
                            placeholder="Nhập từ vựng..."
                            className={`w-full bg-slate-900 border-2 rounded-xl p-6 text-center text-xl outline-none transition-all shadow-lg
                 ${status === "idle" ? "border-slate-700 focus:border-blue-500 text-white" : ""}
                 ${status === "correct" ? "border-green-500 bg-green-500/10 text-green-400" : ""}
                 ${status === "wrong" ? "border-red-500 bg-red-500/10 text-red-400" : ""}
               `}
                            autoFocus
                        />
                        <AnimatePresence>
                            {status === "correct" && (
                                <motion.div
                                    initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-green-500 text-white p-1 rounded-full"
                                >
                                    <Check size={20} />
                                </motion.div>
                            )}
                            {status === "wrong" && (
                                <motion.div
                                    initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-red-500 text-white p-1 rounded-full"
                                >
                                    <X size={20} />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {status === "wrong" && (
                        <div className="text-center">
                            <p className="text-slate-400 text-sm">Đáp án đúng:</p>
                            <p className="text-xl text-green-400 font-bold">{currentWord.term}</p>
                        </div>
                    )}

                    {status === "idle" ? (
                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-900/20 active:scale-95"
                        >
                            Kiểm tra
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={handleNext}
                            className="w-full bg-slate-100 hover:bg-white text-slate-900 font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 active:scale-95"
                        >
                            Tiếp tục <ArrowRight size={20} />
                        </button>
                    )}
                </form>
            </div>
        </div>
    );
}
