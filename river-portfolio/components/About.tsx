"use client";

import { motion } from "framer-motion";

const paragraphs = [
  "River is a fashion-first UGC creator with an eye trained on texture, light, and the way a garment actually moves.",
  "Her work sits at the intersection of editorial polish and the raw honesty that makes user-generated content convert — think soft natural light, considered styling, and a deeply earthy palette.",
  "She partners with brands building toward ecological luxury: pieces made to last, photographed to be loved.",
];

export default function About() {
  return (
    <section id="about" className="bg-cream py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
        {/* Sticky positioning: image stays pinned while text scrolls past */}
        <div className="md:sticky md:top-24 md:h-[70vh]">
          <div className="h-full overflow-hidden rounded-2xl">
            <img
              src="/images/about.svg"
              alt="River at work"
              className="earthy-img h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 text-sm uppercase tracking-wider2 text-clay"
          >
            About River
          </motion.p>

          {paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.8,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mb-7 font-serif text-2xl font-light leading-relaxed text-ink md:text-3xl"
            >
              {p}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
