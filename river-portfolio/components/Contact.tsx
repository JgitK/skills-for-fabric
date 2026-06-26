"use client";

import { motion } from "framer-motion";
import SplitText from "./SplitText";

export default function Contact() {
  return (
    <section id="contact" className="bg-ink py-32 text-cream">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="mb-8 text-sm uppercase tracking-wider2 text-stone">
          Let&apos;s create something
        </p>

        <h2 className="font-serif text-5xl font-light leading-tight md:text-7xl">
          <SplitText text="Have a brand" />
          <br />
          <SplitText text="story to tell?" className="italic text-stone" delay={0.15} />
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto mt-8 max-w-md leading-relaxed text-cream/70"
        >
          Currently booking fashion & lifestyle collaborations. Send a note with
          your brand, timeline, and the feeling you&apos;re after.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="mailto:hello@rivercreates.co"
            className="rounded-full bg-cream px-8 py-4 text-sm tracking-wide text-ink transition-colors hover:bg-clay hover:text-cream"
          >
            hello@rivercreates.co
          </a>
          <a
            href="#top"
            className="rounded-full border border-cream/30 px-8 py-4 text-sm tracking-wide text-cream transition-colors hover:border-clay hover:text-clay"
          >
            Download media kit
          </a>
        </motion.div>

        <p className="mt-20 text-xs tracking-wide text-cream/40">
          © {new Date().getFullYear()} River · UGC Creator · Fashion & Lifestyle
        </p>
      </div>
    </section>
  );
}
