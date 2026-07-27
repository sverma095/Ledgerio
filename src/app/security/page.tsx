import type { Metadata } from "next";
import { FeatureDetailPage } from "@/components/feature-detail-page";
import { SECURITY_FEATURES } from "@/content/data";

export const metadata: Metadata = {
  title: "Security",
  description:
    "Your books are sensitive data. Here's exactly how Ledgerio protects them — no vague marketing claims.",
  alternates: { canonical: "/security" },
};

export default function SecurityPage() {
  return (
    <FeatureDetailPage
      pageName="Security"
      path="/security"
      eyebrow="Security"
      title="Security, by design"
      description="Your books are sensitive data. Here's exactly how they're protected — no vague marketing claims."
      features={SECURITY_FEATURES}
      footnote="We're an early-stage product — a formal SOC 2 or ISO 27001 certification isn't in place yet. If security compliance is a hard requirement for your business, reach out before signing up."
    />
  );
}

