"use client";

import { useState } from "react";

const WORDS = [
  "time",
  "planet",
  "keyboard",
  "focus",
  "music",
  "cloud",
  "speed",
  "future",
  "vega",
  "galaxy",
];

export default function TypingTest() {
  const [input, setInput] = useState("");
  const [currentWord, setCurrentWord] = useState(0);

  const [timeLeft, setTimeLeft] = useState(30);
  const [started, setStarted] = useState(false);
  
  const [correctWords, setCorrectWords] = useState<number[]>([]);
  const [incorrectWords, setIncorrectWords] = useState<number[]>([]);

  const handleChange = (value: string) => {
    setInput(value);

    if (value.endsWith(" ")) {
      const typedWord = value.trim();

      if (typedWord === WORDS[currentWord]) {
        setCorrectWords((prev) => [...prev, currentWord]);
      } else {
        setIncorrectWords((prev) => [...prev, currentWord]);
      }

      setCurrentWord((prev) => prev + 1);
      setInput("");
    }
  };

  return (
    <div className="mt-20 w-full max-w-4xl mx-auto text-center">
      <h2 className="text-4xl font-bold mb-8">
        Typing Arena
      </h2>

      <div className="text-2xl leading-loose mb-8">
        {WORDS.map((word, index) => {
          let color = "text-gray-500";

          if (correctWords.includes(index)) {
            color = "text-green-400";
          }

          if (incorrectWords.includes(index)) {
            color = "text-red-400";
          }

          if (index === currentWord) {
            color = "text-yellow-400";
          }

          return (
            <span
              key={index}
              className={`${color} mr-3`}
            >
              {word}
            </span>
          );
        })}
      </div>

      <input
        value={input}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Start typing..."
        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-5 py-4 text-xl outline-none"
      />

      <div className="mt-6 flex justify-center gap-10">
        <p>✅ Correct: {correctWords.length}</p>
        <p>❌ Wrong: {incorrectWords.length}</p>
      </div>
    </div>
  );
}