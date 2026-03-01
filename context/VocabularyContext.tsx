"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Word } from "@/types";

interface VocabularyContextType {
    words: Word[];
    setWords: (words: Word[]) => void;
    isLoaded: boolean;
}

const VocabularyContext = createContext<VocabularyContextType | undefined>(undefined);

export function VocabularyProvider({ children }: { children: React.ReactNode }) {
    const [words, setWords] = useState<Word[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem("vocabulary");
        if (stored) {
            try {
                setWords(JSON.parse(stored));
            } catch (e) {
                console.error("Failed to parse vocabulary", e);
            }
        }
        setIsLoaded(true);
    }, []);

    // Save to localStorage whenever words change
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("vocabulary", JSON.stringify(words));
        }
    }, [words, isLoaded]);

    return (
        <VocabularyContext.Provider value={{ words, setWords, isLoaded }}>
            {children}
        </VocabularyContext.Provider>
    );
}

export function useVocabulary() {
    const context = useContext(VocabularyContext);
    if (context === undefined) {
        throw new Error("useVocabulary must be used within a VocabularyProvider");
    }
    return context;
}
