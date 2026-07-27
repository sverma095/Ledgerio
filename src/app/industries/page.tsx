import type { Metadata } from "next";
import { FeatureDetailPage } from "@/components/feature-detail-page";
import { INDUSTRIES } from "@/content/data";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Ledgerio fits how Indian businesses actually work — retail, services, manufacturing, and freelancers alike.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <FeatureDetailPage
      pageName="Industries"
      path="/industries"
      eyebrow="Industries"
      title="Built for how Indian businesses actually work"
      description="Whatever you sell or bill for, Ledgerio's core workflow — invoice, track, comply — fits."
      features={INDUSTRIES}
    />
  );
}
