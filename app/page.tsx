"use client";

import { useVocabulary } from "@/context/VocabularyContext";
import { BookOpen, BrainCircuit, Gamepad2, Upload, Sword } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  const { words } = useVocabulary();

  const features = [
    {
      href: "/import",
      title: "Nhập Từ Vựng",
      desc: "Thêm danh sách từ mới",
      icon: Upload,
      color: "from-blue-500 to-cyan-400",
      delay: 0.1
    },
    {
      href: "/flashcards",
      title: "Flashcards",
      desc: "Lật thẻ để học từ",
      icon: BookOpen,
      color: "from-teal-400 to-emerald-500",
      delay: 0.2
    },
    {
      href: "/quiz",
      title: "Quiz",
      desc: "Kiểm tra kiến thức",
      icon: BrainCircuit,
      color: "from-purple-500 to-pink-500",
      delay: 0.3
    },
    {
      href: "/match",
      title: "Nối Từ",
      desc: "Trò chơi ghép cặp",
      icon: Gamepad2,
      color: "from-orange-400 to-red-500",
      delay: 0.4
    },
    {
      href: "/fill",
      title: "Điền Từ",
      desc: "Hoàn thành câu",
      icon: Sword,
      color: "from-indigo-400 to-violet-500",
      delay: 0.5
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[100px]" />
      </div>

      <header className="text-center mb-12 relative z-10">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent"
        >
          Học Từ Mới
        </motion.h1>
        <motion.p
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-slate-400 text-lg"
        >
          {words.length > 0
            ? `Bạn đang có ${words.length} từ vựng trong kho.`
            : "Bắt đầu bằng cách nhập từ vựng mới."}
        </motion.p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl relative z-10">
        {features.map((f) => (
          <Link key={f.href} href={f.href} className="group">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: f.delay }}
              className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl hover:border-slate-600 transition-all hover:bg-slate-800/50 group-hover:-translate-y-1 relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${f.color}`} />
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${f.color} shadow-lg shadow-white/5`}>
                  <f.icon className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-100 group-hover:text-white transition-colors">{f.title}</h3>
                  <p className="text-slate-400 group-hover:text-slate-300 transition-colors">{f.desc}</p>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
