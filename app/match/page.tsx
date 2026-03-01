"use client";

import { useState, useEffect } from "react";
import { useVocabulary } from "@/context/VocabularyContext";
import { Home, RefreshCw, Trophy } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { clsx } from "clsx";

interface Card {
    id: string; // "word_id-type" e.g. "1-term", "1-def"
    wordId: string;
    content: string;
    type: "term" | "def";
    matched: boolean;
}

export default function MatchPage() {
    const { words } = useVocabulary();
    const [cards, setCards] = useState<Card[]>([]);
    const [selected, setSelected] = useState<string[]>([]); // Card IDs
    const [isProcessing, setIsProcessing] = useState(false);
    const [startTime, setStartTime] = useState<number | null>(null);
    const [endTime, setEndTime] = useState<number | null>(null);

    useEffect(() => {
        initGame();
    }, [words]);

    const initGame = () => {
        if (words.length === 0) return;

        // Take first 6 words just to make it playable on screen, or all if less
        // Ideally shuffle and take N words.
        const gameWords = [...words].sort(() => Math.random() - 0.5).slice(0, 8);

        const newCards: Card[] = [];
        gameWords.forEach(w => {
            newCards.push({ id: `${w.id}-term`, wordId: w.id, content: w.term, type: "term", matched: false });
            newCards.push({ id: `${w.id}-def`, wordId: w.id, content: w.definition, type: "def", matched: false });
        });

        setCards(newCards.sort(() => Math.random() - 0.5));
        setSelected([]);
        setIsProcessing(false);
        setStartTime(Date.now());
        setEndTime(null);
    };

    const handleCardClick = (cardId: string) => {
        if (isProcessing || endTime) return;
        if (selected.includes(cardId)) return; // Already selected

        // Find card
        const card = cards.find(c => c.id === cardId);
        if (!card || card.matched) return;

        const newSelected = [...selected, cardId];
        setSelected(newSelected);

        if (newSelected.length === 2) {
            setIsProcessing(true);
            checkMatch(newSelected[0], newSelected[1]);
        }
    };

    const checkMatch = (id1: string, id2: string) => {
        const card1 = cards.find(c => c.id === id1);
        const card2 = cards.find(c => c.id === id2);

        if (card1 && card2 && card1.wordId === card2.wordId) {
            // Match!
            setTimeout(() => {
                setCards(prev => prev.map(c =>
                    (c.id === id1 || c.id === id2) ? { ...c, matched: true } : c
                ));
                setSelected([]);
                setIsProcessing(false);
                checkWin();
            }, 500);
        } else {
            // No match
            setTimeout(() => {
                setSelected([]);
                setIsProcessing(false);
            }, 1000);
        }
    };

    const checkWin = () => {
        // We check based on previous state + this update. 
        // Actually easier to check in useEffect or just assume if all matched.
        // Since state update is async, we can't check 'cards' immediately here easily 
        // unless we calculate derived state. 
        // Let's use useEffect for win check.
    };

    useEffect(() => {
        if (cards.length > 0 && cards.every(c => c.matched) && !endTime) {
            setEndTime(Date.now());
        }
    }, [cards, endTime]);

    if (words.length === 0) {
        return (
            <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
                <Link href="/import" className="text-blue-400 hover:text-blue-300">Cần nhập từ trước</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 flex flex-col items-center">
            <header className="w-full max-w-4xl flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                    Nối Từ
                </h1>
                <div className="flex gap-4 items-center">
                    {startTime && !endTime && (
                        <div className="font-mono text-slate-400">Time: {Math.floor((Date.now() - startTime) / 1000)}s</div>
                    )}
                    <Link href="/" className="text-slate-400 hover:text-white transition-all p-2 rounded-full hover:bg-slate-800">
                        <Home size={24} />
                    </Link>
                </div>
            </header>

            {endTime ? (
                <div className="flex-1 flex flex-col items-center justify-center space-y-8 animate-in fade-in zoom-in duration-500">
                    <Trophy size={80} className="text-yellow-400" />
                    <h2 className="text-4xl font-bold">Hoàn thành!</h2>
                    <p className="text-xl text-slate-400">Thời gian: {((endTime - startTime!) / 1000).toFixed(1)}s</p>
                    <button
                        onClick={initGame}
                        className="px-8 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold shadow-lg shadow-blue-900/20 active:scale-95 transition-all flex items-center gap-2"
                    >
                        <RefreshCw size={20} /> Chơi Lại
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl">
                    {cards.map((card) => {
                        const isSelected = selected.includes(card.id);
                        // Correct logic: if we are processing and this card is selected, 
                        // and it's a mismatch (implied by processing not clearing yet), we show red?
                        // Or just show selected color.
                        // Let's keep simpler: Selected = Blue. Matched = Invisible/Green.

                        return (
                            <motion.button
                                key={card.id}
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{
                                    opacity: card.matched ? 0 : 1,
                                    scale: card.matched ? 0 : 1,
                                    borderColor: isSelected ? "#3b82f6" : "#334155",
                                    backgroundColor: isSelected ? "#1e293b" : "#0f172a"
                                }}
                                onClick={() => handleCardClick(card.id)}
                                disabled={card.matched}
                                className={clsx(
                                    "aspect-video md:aspect-square flex items-center justify-center p-4 rounded-xl border-2 text-center transition-all shadow-lg",
                                    isSelected ? "ring-2 ring-blue-500/50 shadow-blue-500/20" : "hover:border-slate-500"
                                )}
                            >
                                <span className="text-sm md:text-lg font-medium select-none">
                                    {card.content}
                                </span>
                            </motion.button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
