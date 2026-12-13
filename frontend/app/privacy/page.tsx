import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { PRIVACY_SECTIONS } from "@/lib/legal/privacy";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "How Alevate Spaces collects, uses, shares and keeps personal data collected through this website.",
    alternates: { canonical: "/privacy" },
};

export default function Page() {
    return <LegalPage title="Privacy Policy" sections={PRIVACY_SECTIONS} />;
}
