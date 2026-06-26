"use client";

import { motion } from "framer-motion";

type Props = {
  text: string;
  className?: string;
  delay?: number;
  /** seconds between each word appearing */
  stagger?: number;
};

/**
 * Word-level text splitting. Each word animates up + fades in with a
 * staggered, eased reveal — the classic editorial headline entrance.
 */
export default function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.08,
}: Props) {
  const words = text.split(" ");

  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block overflow-hidden align-top"
        >
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{
              duration: 0.9,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1], // custom easing — gentle, luxurious
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
