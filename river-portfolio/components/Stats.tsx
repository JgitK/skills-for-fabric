"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toLocaleString());

  useEffect(() => {
    if (inView) {
      const controls = animate(count, to, {
        duration: 1.8,
        ease: [0.22, 1, 0.36, 1],
      });
      return controls.stop;
    }
  }, [inView, to, count]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

const stats = [
  { value: 4.2, suffix: "M", label: "Total content views", decimal: true },
  { value: 38, suffix: "+", label: "Brand collaborations" },
  { value: 7.4, suffix: "%", label: "Avg. engagement rate", decimal: true },
  { value: 120, suffix: "K", label: "Combined following" },
];

export default function Stats() {
  return (
    <section className="bg-moss py-24 text-cream">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
            className="text-center md:text-left"
          >
            <p className="font-serif text-5xl font-light md:text-6xl">
              {s.decimal ? (
                <DecimalCounter to={s.value} suffix={s.suffix} />
              ) : (
                <Counter to={s.value} suffix={s.suffix} />
              )}
            </p>
            <p className="mt-3 text-sm tracking-wide text-cream/70">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function DecimalCounter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => v.toFixed(1));

  useEffect(() => {
    if (inView) {
      const controls = animate(count, to, {
        duration: 1.8,
        ease: [0.22, 1, 0.36, 1],
      });
      return controls.stop;
    }
  }, [inView, to, count]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}
