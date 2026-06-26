"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SplitText from "./SplitText";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  // Scroll tracking scoped to the hero element
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax: image drifts slower than the text as you scroll away
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden bg-sand"
    >
      {/* Parallax image panel */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-y-[-10%] right-0 hidden w-1/2 md:block"
      >
        <img
          src="/images/hero.svg"
          alt="River editorial portrait"
          className="earthy-img h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-sand via-sand/20 to-transparent" />
      </motion.div>

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 mx-auto w-full max-w-6xl px-6"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="mb-6 text-sm uppercase tracking-wider2 text-clay"
        >
          UGC Creator · Fashion & Lifestyle
        </motion.p>

        <h1 className="font-serif text-6xl font-light leading-[0.95] text-ink md:text-8xl">
          <SplitText text="Quietly" delay={0.3} />
          <br />
          <SplitText text="luxurious" delay={0.45} className="italic text-moss" />
          <br />
          <SplitText text="content." delay={0.6} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-md text-lg leading-relaxed text-bark"
        >
          Editorial-grade user-generated content for fashion brands who care
          about craft, sustainability, and a slower kind of beauty.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex items-center gap-5"
        >
          <a
            href="#work"
            className="rounded-full bg-ink px-7 py-3 text-sm tracking-wide text-cream transition-colors hover:bg-clay"
          >
            View the work
          </a>
          <a
            href="#contact"
            className="text-sm tracking-wide text-ink underline-offset-4 hover:underline"
          >
            Collaborate →
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-wider2 text-bark"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="inline-block"
        >
          Scroll
        </motion.span>
      </motion.div>
    </section>
  );
}
