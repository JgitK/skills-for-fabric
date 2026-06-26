"use client";

import { motion } from "framer-motion";

const items = [
  { seed: "look1", title: "Fenty — Spring Capsule", tag: "Unboxing · Reel", span: "row-span-2" },
  { seed: "look2", title: "Gap Denim Restock", tag: "Try-on · Voiceover", span: "" },
  { seed: "look3", title: "The North Face — Trail", tag: "Lifestyle · UGC", span: "" },
  { seed: "look4", title: "Knitwear Editorial", tag: "Aesthetic shots", span: "row-span-2" },
  { seed: "look5", title: "Linen Story", tag: "Testimonial", span: "" },
  { seed: "look6", title: "Autumn Layers", tag: "Reel · Styling", span: "" },
];

export default function Gallery() {
  return (
    <section id="work" className="bg-cream py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex items-end justify-between"
        >
          <h2 className="font-serif text-5xl font-light text-ink md:text-6xl">
            Selected work
          </h2>
          <p className="hidden max-w-xs text-right text-sm text-bark md:block">
            A sample of recent fashion collaborations and lifestyle UGC.
          </p>
        </motion.div>

        <div className="grid auto-rows-[260px] grid-cols-2 gap-5 md:grid-cols-3">
          {items.map((item, i) => (
            <motion.figure
              key={item.seed}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: (i % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative overflow-hidden rounded-xl ${item.span}`}
            >
              <img
                src={`/images/${item.seed}.svg`}
                alt={item.title}
                className="earthy-img h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <figcaption className="absolute bottom-0 left-0 translate-y-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-xs uppercase tracking-wider2 text-stone">
                  {item.tag}
                </p>
                <p className="mt-1 font-serif text-xl text-cream">{item.title}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
