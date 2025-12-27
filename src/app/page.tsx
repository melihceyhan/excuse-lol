"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Zap, Github } from "lucide-react";
import CategorySelector from "@/components/CategorySelector";
import StyleSelector from "@/components/StyleSelector";
import ExcuseResult from "@/components/ExcuseResult";
import FloatingEmojis from "@/components/FloatingEmojis";

interface ExcuseData {
  excuse: string;
  believability: number;
  categoryId: string;
  styleId: string;
}

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("work");
  const [selectedStyle, setSelectedStyle] = useState("believable");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ExcuseData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          categoryId: selectedCategory,
          styleId: selectedStyle,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate excuse");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError("Oops! Failed to generate excuse. Try again!");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateAnother = () => {
    setResult(null);
    handleGenerate();
  };

  return (
    <main className="min-h-screen relative py-8 px-4">
      <FloatingEmojis />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="inline-block mb-4"
          >
            <span className="text-8xl">🤥</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl font-bold text-white mb-4"
            style={{
              fontFamily: "Bangers",
              textShadow: "4px 4px 0 #2d3436, -2px -2px 0 #2d3436",
              letterSpacing: "4px",
            }}
          >
            Excuse.lol
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl md:text-2xl text-white/90 mb-2"
            style={{ fontFamily: "Comic Neue", fontWeight: 700 }}
          >
            Never run out of excuses again! 
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center justify-center gap-2 text-white/70"
          >
            <Sparkles size={16} />
            <span>AI-Powered • Hilariously Creative • Surprisingly Useful</span>
            <Sparkles size={16} />
          </motion.div>
        </motion.header>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="comic-card p-6 md:p-8"
        >
          {/* Step 1: Category */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-xl"
                style={{
                  background: "linear-gradient(135deg, #ff7675, #fd79a8)",
                  fontFamily: "Bangers",
                  border: "3px solid #2d3436",
                }}
              >
                1
              </span>
              <h2
                className="text-2xl font-bold text-gray-800"
                style={{ fontFamily: "Bangers", letterSpacing: "2px" }}
              >
                What do you need an excuse for?
              </h2>
            </div>
            <CategorySelector
              selected={selectedCategory}
              onSelect={setSelectedCategory}
            />
          </div>

          {/* Step 2: Style */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-xl"
                style={{
                  background: "linear-gradient(135deg, #a29bfe, #74b9ff)",
                  fontFamily: "Bangers",
                  border: "3px solid #2d3436",
                }}
              >
                2
              </span>
              <h2
                className="text-2xl font-bold text-gray-800"
                style={{ fontFamily: "Bangers", letterSpacing: "2px" }}
              >
                Pick your excuse style
              </h2>
            </div>
            <StyleSelector selected={selectedStyle} onSelect={setSelectedStyle} />
          </div>

          {/* Step 3: Generate Button */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-xl"
                style={{
                  background: "linear-gradient(135deg, #55efc4, #00b894)",
                  fontFamily: "Bangers",
                  border: "3px solid #2d3436",
                }}
              >
                3
              </span>
              <h2
                className="text-2xl font-bold text-gray-800"
                style={{ fontFamily: "Bangers", letterSpacing: "2px" }}
              >
                Generate your excuse!
              </h2>
            </div>

            <motion.button
              whileHover={{ scale: 1.05, rotate: [-1, 1, -1, 0] }}
              whileTap={{ scale: 0.95 }}
              onClick={handleGenerate}
              disabled={isLoading}
              className="action-btn"
            >
              {isLoading ? (
                <span className="flex items-center gap-3">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                  >
                    <Zap size={28} />
                  </motion.div>
                  Generating...
                </span>
              ) : (
                <span className="flex items-center gap-3">
                  🎲 Generate Excuse!
                </span>
              )}
            </motion.button>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 text-red-500 font-bold"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Result */}
        <AnimatePresence>
          {result && (
            <ExcuseResult
              excuse={result.excuse}
              believability={result.believability}
              categoryId={result.categoryId}
              styleId={result.styleId}
              onGenerateAnother={handleGenerateAnother}
            />
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 text-center text-white/70"
        >
          <a
            href="https://github.com/melihceyhan/excuse-lol"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-white transition-colors mb-2"
          >
            <Github size={18} />
            Star on GitHub
          </a>
          <p className="text-sm">
            Made with 🤥 and zero accountability
          </p>
          <p className="text-xs mt-1 text-white/50">
            Disclaimer: We are not responsible for any consequences of using these excuses. Use at your own risk! 😅
          </p>
        </motion.footer>
      </div>
    </main>
  );
}
