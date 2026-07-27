"use client";

import { motion } from "framer-motion";
import { Check, FlaskConical, Clock } from "lucide-react";
import type { ComplianceBadge } from "@/content/data";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<ComplianceBadge["status"], { className: string; Icon: typeof Check; label: string }> = {
  live: {
    className: "bg-brand-emerald/10 border-brand-emerald/25 text-brand-emerald",
    Icon: Check,
    label: "Live",
  },
  beta: {
    className: "bg-amber-500/10 border-amber-500/25 text-amber-600 dark:text-amber-400",
    Icon: FlaskConical,
    label: "Beta",
  },
  soon: {
    className: "bg-black/[0.03] dark:bg-white/5 border-surface-border dark:border-surface-border-dark text-ink-muted dark:text-ink-muted-dark",
    Icon: Clock,
    label: "Coming soon",
  },
};

export function ComplianceBadges({ badges }: { badges: ComplianceBadge[] }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-wrap items-center justify-center gap-2.5"
    >
      {badges.map((badge) => {
        const style = STATUS_STYLES[badge.status];
        const Icon = style.Icon;
        return (
          <span
            key={badge.label}
            title={style.label}
            className={cn(
              "inline-flex items-center gap-1.5 text-xs font-medium border px-3 py-1.5 rounded-full",
              style.className
            )}
          >
            <Icon className="w-3 h-3" />
            {badge.label}
          </span>
        );
      })}
    </motion.div>
  );
}
