"use client";

import { motion } from "framer-motion";

const brands = ["FENTY", "GAP", "THE NORTH FACE", "FENTY", "GAP", "THE NORTH FACE"];

export default function Brands() {
  return (
    <section id="brands" className="border-y border-ink/10 bg-sand py-16">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-10 text-center text-sm uppercase tracking-wider2 text-bark"
      >
        Trusted by
      </motion.p>

      {/* Infinite marquee — logos drift continuously */}
      <div className="relative flex overflow-hidden">
        <motion.div
          className="flex shrink-0 gap-20 pr-20"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
        >
          {[...brands, ...brands].map((b, i) => (
            <span
              key={i}
              className="whitespace-nowrap font-serif text-4xl font-light tracking-wide text-ink/70 md:text-5xl"
            >
              {b}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
