"use client";

import { motion } from "framer-motion";
import type { OnboardingStep } from "@/content/data";

export function HowItWorks({ steps }: { steps: OnboardingStep[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
      {steps.map((s, i) => (
        <motion.div
          key={s.step}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <div className="w-11 h-11 rounded-full bg-brand-gradient text-white font-bold flex items-center justify-center mx-auto mb-4 shadow-glow">
            {s.step}
          </div>
          <h3 className="text-base font-semibold text-ink dark:text-ink-dark mb-1.5">{s.title}</h3>
          <p className="text-sm text-ink-muted dark:text-ink-muted-dark leading-relaxed">{s.description}</p>
        </motion.div>
      ))}
    </div>
  );
}
