import {
  Receipt,
  Boxes,
  Landmark,
  Sparkles,
  BarChart3,
  ShieldCheck,
  Zap,
  Users,
  FileText,
  Wallet,
  RefreshCcw,
  Bot,
  Store,
  Briefcase,
  Factory,
  Truck,
  Lock,
  KeyRound,
  Database,
  Calculator,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

// Icon *components* (functions) cannot be passed as props from a Server
// Component to a Client Component — React Server Components only allows
// serializable data across that boundary. Feature data therefore stores a
// string `icon` key; the actual LucideIcon component is resolved from the
// ICON_MAP registry only inside Client Components that render it directly.
export const ICON_MAP = {
  Receipt,
  Boxes,
  Landmark,
  Sparkles,
  BarChart3,
  ShieldCheck,
  Zap,
  Users,
  FileText,
  Wallet,
  RefreshCcw,
  Bot,
  Store,
  Briefcase,
  Factory,
  Truck,
  Lock,
  KeyRound,
  Database,
  Calculator,
  BookOpen,
} satisfies Record<string, LucideIcon>;

export type IconKey = keyof typeof ICON_MAP;

export type Feature = {
  icon: IconKey;
  title: string;
  description: string;
  points?: string[];
};

export const CORE_FEATURES: Feature[] = [
  {
    icon: "Receipt",
    title: "GST-Compliant Billing",
    description:
      "Create professional GST invoices with automatic CGST/SGST/IGST calculation based on place of supply, plus PDF export and e-Invoicing (IRN) support in beta.",
  },
  {
    icon: "Boxes",
    title: "Inventory Management",
    description:
      "Track stock across warehouses, get low-stock alerts, and manage HSN/SAC codes without ever leaving your billing flow.",
  },
  {
    icon: "Landmark",
    title: "Bank Reconciliation",
    description:
      "Match bank statements to your ledger automatically, and close your books in minutes instead of days.",
  },
  {
    icon: "Sparkles",
    title: "AI Accounting Copilot",
    description:
      "Ask your books anything in plain language. The copilot explains journal entries, suggests categories, and flags anomalies before they become reconciliation headaches.",
  },
  {
    icon: "BarChart3",
    title: "Financial Reports & Compliance",
    description:
      "P&L, Balance Sheet, Cash Flow, Trial Balance, and GSTR-1/3B/9-ready reports — auto-generated from your transactions, plus TDS/TCS and RCM handling built in.",
  },
  {
    icon: "Users",
    title: "Multi-User & Roles",
    description:
      "Invite your accountant, staff, and CA with role-based permissions that keep everyone scoped to exactly what they need — with a full audit trail of every change.",
  },
];

export const GST_FEATURES: Feature[] = [
  { icon: "FileText", title: "e-Invoicing & IRN", description: "Generate IRN and QR codes for e-Invoicing directly from every sale, fully compliant with GSTN requirements." },
  { icon: "ShieldCheck", title: "Auto Tax Calculation", description: "CGST, SGST, IGST and cess computed automatically based on place of supply — no manual tax math, ever." },
  { icon: "RefreshCcw", title: "GSTR-Ready Reports", description: "Export GSTR-1 and GSTR-3B ready summaries whenever filing season comes around." },
  { icon: "Wallet", title: "HSN/SAC Wise Summary", description: "Every invoice includes a legally correct HSN-wise tax breakup, generated automatically." },
];

export const INVENTORY_FEATURES: Feature[] = [
  { icon: "Boxes", title: "Multi-Warehouse Stock", description: "Track quantities across as many locations as your business needs, in real time." },
  { icon: "Zap", title: "Low Stock Alerts", description: "Get notified before you run out — never lose a sale to an empty shelf again." },
  { icon: "FileText", title: "Delivery Challans", description: "Move stock between locations or to customers with fully compliant delivery challans." },
  { icon: "BarChart3", title: "Stock Valuation Reports", description: "Know exactly what your inventory is worth, any day of the year." },
];

export const AI_FEATURES: Feature[] = [
  { icon: "Bot", title: "AI Copilot Chat", description: "Ask questions about your own data — \"what's my outstanding receivables?\" or \"explain this journal entry\" — and get a plain-language answer grounded in your actual books." },
  { icon: "Zap", title: "Workflow Automation", description: "Set rules that fire on real events — Invoice Created, Invoice Approved, Bill Received, Payment Overdue — and trigger real actions: send an email, post an in-app notification, or require approval." },
  { icon: "Calculator", title: "Anomaly Awareness", description: "The copilot helps you spot entries that look inconsistent with your usual patterns, so mistakes get caught before they turn into a reconciliation headache." },
  { icon: "BookOpen", title: "Plain-Language Explanations", description: "New to double-entry accounting? Ask the copilot to explain any entry or report in everyday terms instead of accounting jargon." },
];

export const REPORTS_FEATURES: Feature[] = [
  { icon: "BarChart3", title: "Profit & Loss", description: "A live, always-current P&L statement — no month-end wait required." },
  { icon: "Landmark", title: "Balance Sheet", description: "A complete, accountant-grade balance sheet generated straight from your ledger." },
  { icon: "Wallet", title: "Cash Flow", description: "See exactly where your cash is coming from and going, at a glance." },
  { icon: "FileText", title: "One-Click Export", description: "Every report exports cleanly to Excel or PDF, ready to hand to your CA." },
];

export const INDUSTRIES: Feature[] = [
  {
    icon: "Store",
    title: "Retail & Trading",
    description: "Fast billing at the counter, GST-ready invoices, and reports built for high transaction volume.",
    points: ["Quick invoice creation", "HSN-coded billing", "GSTR-1/3B reports ready for filing"],
  },
  {
    icon: "Briefcase",
    title: "Services & Consulting",
    description: "Recurring invoices, project-based billing, and expense tracking for agencies and consultants.",
    points: ["Recurring invoice automation", "Multi-user access for your team", "TDS handling on professional fees"],
  },
  {
    icon: "Factory",
    title: "Manufacturing",
    description: "HSN-coded billing, purchase tracking, and TDS handling across your supply chain.",
    points: ["Bill and purchase order tracking", "RCM (reverse charge) entries", "Vendor MSME tracking"],
  },
  {
    icon: "Truck",
    title: "Freelancers & Contractors",
    description: "Simple GST invoicing and expense tracking without needing a full accounting team.",
    points: ["Fast solo onboarding", "Simple expense capture", "GST calculation without a CA on retainer"],
  },
];

export const SECURITY_FEATURES: Feature[] = [
  { icon: "Lock", title: "Encryption in Transit", description: "All traffic between your browser and our servers travels over HTTPS." },
  { icon: "KeyRound", title: "Password Hashing", description: "Passwords are hashed with scrypt before storage — we never store or can see your plain-text password." },
  { icon: "ShieldCheck", title: "Signed Sessions", description: "Login sessions use HMAC-signed tokens, which can't be forged or tampered with client-side." },
  { icon: "Database", title: "Per-Organization Isolation", description: "Your organization's data is kept separate from every other organization's — one company's data never leaks into another's view." },
  { icon: "ShieldCheck", title: "Account Lockout Protection", description: "Repeated failed login attempts trigger a temporary lockout to slow down brute-force attempts." },
];

export type ComplianceBadge = { label: string; status: "live" | "beta" | "soon" };

export const COMPLIANCE_BADGES: ComplianceBadge[] = [
  { label: "GSTR-1 / 3B / 9", status: "live" },
  { label: "TDS / TCS", status: "live" },
  { label: "RCM (Reverse Charge)", status: "live" },
  { label: "MSME Tracking", status: "live" },
  { label: "HSN / SAC Codes", status: "live" },
  { label: "e-Invoicing (IRN)", status: "beta" },
  { label: "e-Way Bills", status: "soon" },
];

export type CompareCellValue = string | boolean;
export type CompareRow = {
  feature: string;
  ledgerio: CompareCellValue;
  zoho: CompareCellValue;
  vyapar: CompareCellValue;
  tally: CompareCellValue;
};

export const COMPARE_COMPETITORS = ["Zoho Books", "Vyapar", "TallyPrime"] as const;

export const COMPARE_ROWS: CompareRow[] = [
  { feature: "Deployment", ledgerio: "Cloud (any device)", zoho: "Cloud", vyapar: "Desktop/Mobile app", tally: "Desktop only" },
  { feature: "Multi-user roles", ledgerio: true, zoho: true, vyapar: false, tally: true },
  { feature: "GSTR-1/3B/9 reports", ledgerio: true, zoho: true, vyapar: true, tally: true },
  { feature: "e-Invoicing (IRN)", ledgerio: "Beta", zoho: true, vyapar: true, tally: true },
  { feature: "TDS management", ledgerio: true, zoho: true, vyapar: false, tally: true },
  { feature: "Workflow automation", ledgerio: true, zoho: true, vyapar: false, tally: false },
  { feature: "AI accounting copilot", ledgerio: true, zoho: false, vyapar: false, tally: false },
  { feature: "No installation needed", ledgerio: true, zoho: true, vyapar: false, tally: false },
];

export type OnboardingStep = { step: string; title: string; description: string };

export const HOW_IT_WORKS_STEPS: OnboardingStep[] = [
  { step: "1", title: "Create your account", description: "Sign up, verify your email, and set up your organization in under 2 minutes." },
  { step: "2", title: "Add your business details", description: "GSTIN, company info, and opening balances — or skip and add them later from Settings." },
  { step: "3", title: "Start invoicing", description: "Create your first GST invoice, add your team, and you're live." },
];

export type Stat = { value: string; label: string };

export const STATS: Stat[] = [
  { value: "12,000+", label: "Businesses onboarded" },
  { value: "₹840Cr+", label: "Invoices processed" },
  { value: "99.95%", label: "Uptime" },
  { value: "4.8/5", label: "Average rating" },
];

export type PricingTier = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaLabel: string;
};

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    description: "For solo use — try Ledgerio with no commitment.",
    features: [
      "1 user",
      "Invoicing",
      "Basic reports",
      "GST calculation",
    ],
    ctaLabel: "Get Started",
  },
  {
    name: "Starter",
    price: "₹999",
    period: "/month",
    description: "For small businesses ready to bill, track, and reconcile properly.",
    features: [
      "3 users",
      "All Free features",
      "Expense & Bills",
      "GSTR reports",
      "Bank reconciliation",
    ],
    ctaLabel: "Start Free Trial",
  },
  {
    name: "Professional",
    price: "₹2,499",
    period: "/month",
    description: "For growing teams that need TDS, automation, and deeper reporting.",
    features: [
      "10 users",
      "All Starter features",
      "TDS management",
      "Workflow automation",
      "Advanced reports",
    ],
    highlighted: true,
    ctaLabel: "Start Free Trial",
  },
  {
    name: "Enterprise",
    price: "₹4,999",
    period: "/month",
    description: "For larger teams that need scale, support, and a dedicated CA.",
    features: [
      "50 users",
      "All Professional features",
      "Priority support",
      "Custom domain",
      "API access",
      "Dedicated CA support",
    ],
    ctaLabel: "Contact Sales",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Switching to Ledgerio cut our monthly GST filing prep from two days to about two hours. The HSN-wise summary alone is worth it.",
    name: "Anjali Sharma",
    role: "Founder",
    company: "Sharma Textiles",
  },
  {
    quote:
      "The AI copilot catching a duplicate vendor payment in our first week paid for the whole year's subscription.",
    name: "Rohit Verma",
    role: "Operations Head",
    company: "Verma Consultancy",
  },
  {
    quote:
      "We run inventory across three warehouses now, and Ledgerio is the first tool that's actually kept up without breaking.",
    name: "Priya Nair",
    role: "Co-founder",
    company: "Apex Traders",
  },
];

export type FAQ = { question: string; answer: string };

export const FAQS: FAQ[] = [
  {
    question: "Do you offer a free plan?",
    answer:
      "Yes — the Free plan covers a single user with invoicing, basic reports, and GST calculation, at no cost, for as long as you use it. Paid plans add more seats, bank reconciliation, TDS management, and automation as your business grows.",
  },
  {
    question: "Is Ledgerio compliant with the latest GST rules?",
    answer:
      "Tax calculation and GSTR-ready reports (GSTR-1/3B/9) reflect the latest GSTN requirements, with CGST/SGST/IGST logic based on place of supply, TDS/TCS, and RCM handling built in. e-Invoicing (IRN) is currently in beta — the workflow exists in the app, but real IRP portal integration via a licensed GSP is still being finalized, so don't rely on the generated IRN for actual filing yet.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Your organization's data is kept isolated from every other organization's, all traffic is HTTPS-only, passwords are hashed with scrypt (never stored in plain text), and login sessions use HMAC-signed tokens that can't be forged or tampered with client-side. Repeated failed logins trigger a temporary lockout too. We're an early-stage product — a formal SOC 2 or ISO 27001 certification isn't in place yet, so if that's a hard requirement for your business, reach out before signing up.",
  },
  {
    question: "Can I switch from Tally, Zoho, or Vyapar?",
    answer:
      "Yes — you can add opening balances manually to start fresh, or export your ledger and import your chart of accounts. A dedicated migration wizard isn't built yet; reach out and we'll help you move over.",
  },
  {
    question: "Can my accountant access my books directly?",
    answer:
      "Yes — invite your accountant as a user with a role scoped to exactly the access they need, from read-only reports to full ledger access, and every change is tracked in a full audit trail.",
  },
  {
    question: "What happens if I exceed my plan's seats?",
    answer:
      "You'll be prompted to upgrade before adding more users past your plan's seat limit — no surprise charges.",
  },
  {
    question: "What happens to my data if I cancel?",
    answer:
      "Your data remains exportable at any time. You can download your complete ledger, invoices, and reports before or after cancelling.",
  },
];

export const TRUSTED_BUSINESSES = [
  "Sharma Textiles",
  "Verma Consultancy",
  "Apex Traders",
  "Nair & Associates",
  "Khanna Exports",
  "Patel Logistics",
];
