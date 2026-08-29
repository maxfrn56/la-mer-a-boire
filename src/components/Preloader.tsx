import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let value = 0;
    const interval = setInterval(() => {
      // Progression irrégulière pour un rendu plus organique
      value = Math.min(100, value + Math.floor(Math.random() * 12) + 3);
      setCount(value);
      if (value >= 100) {
        clearInterval(interval);
        setTimeout(onComplete, 900);
      }
    }, 110);
    return () => clearInterval(interval);
  }, [onComplete]);

  const words = ["La ", "Mer ", "à ", "Boire"];

  return (
    <motion.div
      className="preloader"
      exit={{ y: "-100%" }}
      transition={{ duration: 1.1, ease: EASE }}
    >
      <h1 className="preloader__title" aria-label="La Mer à Boire">
        {words.map((word, i) => (
          <span key={i} style={{ overflow: "hidden", display: "inline-block" }}>
            <motion.span
              className="word"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.15 + i * 0.12, ease: EASE }}
            >
              {i === 3 ? <em style={{ color: "var(--cuivre-clair)" }}>{word}</em> : word}
            </motion.span>
          </span>
        ))}
      </h1>

      <div className="preloader__sub">
        <motion.div
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.8, ease: EASE }}
        >
          Bistrot gourmand — Quiberon
        </motion.div>
      </div>

      <motion.div
        className="preloader__counter"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        {count}
      </motion.div>
    </motion.div>
  );
}
