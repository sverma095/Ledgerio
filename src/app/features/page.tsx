import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { FeatureCard } from "@/components/feature-card";
import { ComplianceBadges } from "@/components/compliance-badges";
import { CtaBanner } from "@/components/cta-banner";
import { BreadcrumbJsonLd } from "@/components/json-ld";
import { SITE } from "@/lib/site-config";
import {
  CORE_FEATURES,
  GST_FEATURES,
  INVENTORY_FEATURES,
  AI_FEATURES,
  REPORTS_FEATURES,
  SECURITY_FEATURES,
  COMPLIANCE_BADGES,
} from "@/content/data";

export const metadata: Metadata = {
  title: "Features",
  description:
    "A full breakdown of what Ledgerio does today: GST billing, inventory, banking, AI accounting, reports, and security.",
  alternates: { canonical: "/features" },
};

const CATEGORIES = [
  { title: "GST Compliance", features: GST_FEATURES },
  { title: "Inventory", features: INVENTORY_FEATURES },
  { title: "AI Accounting", features: AI_FEATURES },
  { title: "Reports", features: REPORTS_FEATURES },
  { title: "Security", features: SECURITY_FEATURES },
];

export default function FeaturesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", url: SITE.url }, { name: "Features", url: `${SITE.url}/features` }]} />
      <PageHero
        eyebrow="Features"
        title="Everything your books need, in one place"
        description="A full breakdown of what Ledgerio does today — not a wishlist, what's actually built and working."
      />

      <section className="container-page pb-16">
        <ComplianceBadges badges={COMPLIANCE_BADGES} />
      </section>

      <section className="container-page pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </section>

      {CATEGORIES.map((cat) => (
        <section key={cat.title} className="container-page py-16 border-t border-surface-border dark:border-surface-border-dark">
          <h2 className="text-2xl font-bold tracking-tight text-ink dark:text-ink-dark mb-8">
            {cat.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cat.features.map((feature, i) => (
              <FeatureCard key={feature.title} feature={feature} index={i} />
            ))}
          </div>
        </section>
      ))}

      <section className="container-page py-20">
        <CtaBanner />
      </section>
    </>
  );
}
