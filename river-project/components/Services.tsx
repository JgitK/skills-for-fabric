"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "UGC Reels",
    body: "Short-form video built for the feed — unboxings, try-ons, and styling moments shot in soft natural light.",
  },
  {
    title: "Editorial Stills",
    body: "Aesthetic product photography with a considered, earthy palette your brand can repurpose across channels.",
  },
  {
    title: "Voiceover & Testimonial",
    body: "Honest, warm narration that turns a product story into something people actually trust.",
  },
  {
    title: "Campaign Styling",
    body: "End-to-end concepting and styling for capsule launches and seasonal drops.",
  },
];

export default function Services() {
  return (
    <section className="bg-cream py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 font-serif text-5xl font-light text-ink md:text-6xl"
        >
          What I offer
        </motion.h2>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 md:grid-cols-2">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: (i % 2) * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group bg-cream p-10 transition-colors hover:bg-sand"
            >
              <span className="font-serif text-2xl text-clay">
                0{i + 1}
              </span>
              <h3 className="mt-4 font-serif text-3xl font-light text-ink">
                {s.title}
              </h3>
              <p className="mt-4 max-w-sm leading-relaxed text-bark">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
