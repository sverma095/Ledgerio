import type { Metadata } from "next";
import { FeatureDetailPage } from "@/components/feature-detail-page";
import { ComplianceBadges } from "@/components/compliance-badges";
import { GST_FEATURES, COMPLIANCE_BADGES } from "@/content/data";

export const metadata: Metadata = {
  title: "GST Billing Software",
  description:
    "Create GST-compliant invoices with auto tax calculation, GSTR-ready reports, and e-Invoicing in beta.",
  alternates: { canonical: "/gst-billing" },
};

export default function GstBillingPage() {
  return (
    <FeatureDetailPage
      pageName="GST Billing"
      path="/gst-billing"
      eyebrow="GST Billing"
      title="GST-compliant billing, without the guesswork"
      description="CGST, SGST, IGST — calculated correctly every time, with GSTR-ready reports built in and e-Invoicing in beta."
      features={GST_FEATURES}
      beforeFeatures={<ComplianceBadges badges={COMPLIANCE_BADGES} />}
    />
  );
}
