import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ComparisonTable } from "@/components/comparison-table";
import { CtaBanner } from "@/components/cta-banner";
import { BreadcrumbJsonLd } from "@/components/json-ld";
import { SITE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Compare",
  description:
    "An honest comparison of Ledgerio against Zoho Books, Vyapar, and TallyPrime for Indian GST accounting.",
  alternates: { canonical: "/compare" },
};

export default function ComparePage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", url: SITE.url }, { name: "Compare", url: `${SITE.url}/compare` }]} />
      <PageHero
        eyebrow="Compare"
        title="Ledgerio vs the field"
        description="An honest look — we're newer than these players and still building out some features."
      />
      <section className="container-page pb-20">
        <ComparisonTable />
      </section>
      <section className="container-page pb-20">
        <CtaBanner />
      </section>
    </>
  );
}
