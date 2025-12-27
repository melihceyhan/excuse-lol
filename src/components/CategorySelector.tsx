"use client";

import { motion } from "framer-motion";

export interface Category {
  id: string;
  name: string;
  emoji: string;
  color: string;
}

export const CATEGORIES: Category[] = [
  { id: "work", name: "Work", emoji: "💼", color: "#74b9ff" },
  { id: "school", name: "School", emoji: "📚", color: "#a29bfe" },
  { id: "meeting", name: "Meeting", emoji: "📅", color: "#fd79a8" },
  { id: "party", name: "Party", emoji: "🎉", color: "#fdcb6e" },
  { id: "date", name: "Date", emoji: "💕", color: "#ff7675" },
  { id: "gym", name: "Gym", emoji: "💪", color: "#55efc4" },
  { id: "family", name: "Family Event", emoji: "👨‍👩‍👧", color: "#ffeaa7" },
  { id: "text", name: "Reply to Text", emoji: "📱", color: "#81ecec" },
];

interface CategorySelectorProps {
  selected: string;
  onSelect: (id: string) => void;
}

export default function CategorySelector({ selected, onSelect }: CategorySelectorProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {CATEGORIES.map((category, index) => (
        <motion.button
          key={category.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          onClick={() => onSelect(category.id)}
          className={`category-btn flex items-center justify-center gap-2 ${
            selected === category.id ? "selected" : ""
          }`}
          style={{
            background: selected === category.id ? category.color : "white",
          }}
        >
          <span className="text-2xl">{category.emoji}</span>
          <span className="hidden sm:inline">{category.name}</span>
        </motion.button>
      ))}
    </div>
  );
}

