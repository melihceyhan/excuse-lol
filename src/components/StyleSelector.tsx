"use client";

import { motion } from "framer-motion";

export interface Style {
  id: string;
  name: string;
  emoji: string;
  description: string;
}

export const STYLES: Style[] = [
  { id: "believable", name: "Believable", emoji: "🎯", description: "Actually might work" },
  { id: "absurd", name: "Absurd", emoji: "🤪", description: "Completely ridiculous" },
  { id: "medical", name: "Medical", emoji: "🤒", description: "Health-related" },
  { id: "technical", name: "Technical", emoji: "💻", description: "Tech problems" },
  { id: "family", name: "Family Emergency", emoji: "👨‍👩‍👧", description: "Family stuff" },
  { id: "philosophical", name: "Philosophical", emoji: "🧠", description: "Deep thoughts" },
  { id: "dramatic", name: "Dramatic", emoji: "🎭", description: "Over the top" },
  { id: "honest", name: "Brutally Honest", emoji: "😬", description: "The real reason" },
];

interface StyleSelectorProps {
  selected: string;
  onSelect: (id: string) => void;
}

export default function StyleSelector({ selected, onSelect }: StyleSelectorProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {STYLES.map((style, index) => (
        <motion.button
          key={style.id}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.03 }}
          onClick={() => onSelect(style.id)}
          className={`style-btn ${selected === style.id ? "selected" : ""}`}
          title={style.description}
        >
          <span className="mr-1">{style.emoji}</span>
          <span className="hidden sm:inline">{style.name}</span>
        </motion.button>
      ))}
    </div>
  );
}

