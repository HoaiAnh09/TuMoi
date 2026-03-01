"use client";

import { useState } from "react";
import { useVocabulary } from "@/context/VocabularyContext";
import { AlertCircle, CheckCircle, Save } from "lucide-react";
import Link from "next/link";
import { Word } from "@/types";

export default function ImportPage() {
    const { setWords } = useVocabulary();
    const [input, setInput] = useState("");
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
    const [message, setMessage] = useState("");
    const [mode, setMode] = useState<"json" | "csv">("csv");

    const parseCSV = (text: string): Word[] => {
        const lines = text.split(/\r?\n/).filter(line => line.trim() !== "");
        return lines.map((line, index) => {
            // Simple Split by comma, assumes no commas in content for MVP
            // For better support, need proper CSV regex or parser
            const parts = line.split(",");
            if (parts.length < 2) throw new Error(`Dòng ${index + 1} không đúng định dạng (cần ít nhất 'term,definition').`);

            const term = parts[0].trim();
            const definition = parts[1].trim();
            const example = parts.slice(2).join(",").trim(); // Re-join rest in case example has commas

            return {
                id: Date.now().toString() + "-" + index,
                term,
                definition,
                example: example || undefined
            };
        });
    };

    const handleSave = () => {
        try {
            let parsed: Word[];

            if (mode === "json") {
                parsed = JSON.parse(input);
                if (!Array.isArray(parsed)) throw new Error("Dữ liệu phải là một mảng JSON.");
                const valid = parsed.every(w => w.id && w.term && w.definition);
                if (!valid) throw new Error("Dữ liệu không đúng định dạng (cần id, term, definition).");
            } else {
                parsed = parseCSV(input);
            }

            setWords(parsed);
            setStatus("success");
            setMessage(`Đã nhập thành công ${parsed.length} từ!`);
        } catch (e: any) {
            setStatus("error");
            setMessage(e.message || "Lỗi cú pháp.");
        }
    };

    const sampleJson = `[
  { "id": "1", "term": "Hello", "definition": "Xin chào", "example": "Hello world" },
  { "id": "2", "term": "Apple", "definition": "Quả táo", "example": "I eat an apple" }
]`;

    const sampleCsv = `Hello, Xin chào, Hello world
Apple, Quả táo, I eat an apple
Computer, Máy tính`;

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 p-8 flex flex-col items-center">
            <div className="max-w-2xl w-full space-y-6">
                <header className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        Nhập Dữ Liệu
                    </h1>
                    <Link href="/" className="text-slate-400 hover:text-white transition-colors">
                        Về Trang Chủ
                    </Link>
                </header>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl">
                    <div className="flex gap-4 mb-4">
                        <button
                            onClick={() => { setMode("csv"); setInput(""); setStatus("idle"); }}
                            className={`flex-1 py-2 rounded-lg transition-colors font-semibold ${mode === "csv" ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-400 hover:bg-slate-700"}`}
                        >
                            CSV (Excel)
                        </button>
                        <button
                            onClick={() => { setMode("json"); setInput(""); setStatus("idle"); }}
                            className={`flex-1 py-2 rounded-lg transition-colors font-semibold ${mode === "json" ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-400 hover:bg-slate-700"}`}
                        >
                            JSON (Nâng cao)
                        </button>
                    </div>

                    <p className="mb-4 text-slate-300">
                        {mode === "csv"
                            ? "Nhập từ và nghĩa, ngăn cách bởi dấu phẩy (từ, nghĩa, ví dụ). Mỗi từ một dòng."
                            : "Dán dữ liệu JSON vào bên dưới để ghi đè danh sách từ hiện tại."}
                    </p>

                    <div className="space-y-4">
                        <div className="relative">
                            <textarea
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder={mode === "csv" ? sampleCsv : sampleJson}
                                className="w-full h-64 bg-slate-950 border border-slate-700 rounded-lg p-4 font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none text-slate-200"
                            />
                            <div className="absolute top-2 right-2">
                                <button
                                    onClick={() => setInput(mode === "csv" ? sampleCsv : sampleJson)}
                                    className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-400 px-2 py-1 rounded transition-colors"
                                >
                                    Dùng mẫu
                                </button>
                            </div>
                        </div>

                        {status !== "idle" && (
                            <div className={`flex items-center gap-2 p-3 rounded-lg ${status === "success" ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
                                }`}>
                                {status === "success" ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                                <span>{message}</span>
                            </div>
                        )}

                        <button
                            onClick={handleSave}
                            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20 active:scale-95"
                        >
                            <Save size={20} />
                            Lưu Dữ Liệu
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
