"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { COMPARE_COMPETITORS, COMPARE_ROWS, type CompareCellValue } from "@/content/data";

function CompareCell({ value }: { value: CompareCellValue }) {
  if (value === true) return <Check className="w-4 h-4 text-brand-emerald mx-auto" />;
  if (value === false) return <X className="w-4 h-4 text-ink-muted/40 dark:text-ink-muted-dark/40 mx-auto" />;
  return <span className="text-xs text-ink-muted dark:text-ink-muted-dark">{value}</span>;
}

export function ComparisonTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl glass shadow-card dark:shadow-card-dark overflow-hidden"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="text-left border-b border-surface-border dark:border-surface-border-dark">
              <th className="p-4 font-semibold text-ink dark:text-ink-dark">Feature</th>
              <th className="p-4 font-semibold text-center bg-brand-gradient-soft">
                <span className="text-gradient">Ledgerio</span>
              </th>
              {COMPARE_COMPETITORS.map((name) => (
                <th key={name} className="p-4 font-semibold text-ink-muted dark:text-ink-muted-dark text-center">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARE_ROWS.map((row, i) => (
              <tr
                key={row.feature}
                className={i % 2 === 0 ? "bg-black/[0.015] dark:bg-white/[0.015]" : ""}
              >
                <td className="p-4 text-ink-muted dark:text-ink-muted-dark">{row.feature}</td>
                <td className="p-4 text-center bg-brand-gradient-soft">
                  <CompareCell value={row.ledgerio} />
                </td>
                <td className="p-4 text-center">
                  <CompareCell value={row.zoho} />
                </td>
                <td className="p-4 text-center">
                  <CompareCell value={row.vyapar} />
                </td>
                <td className="p-4 text-center">
                  <CompareCell value={row.tally} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-ink-muted dark:text-ink-muted-dark text-center py-4 border-t border-surface-border dark:border-surface-border-dark">
        Competitor pricing/features as publicly listed at time of writing — verify current details on their sites.
      </p>
    </motion.div>
  );
}
