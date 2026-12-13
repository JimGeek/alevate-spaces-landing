import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { TERMS_SECTIONS } from "@/lib/legal/terms";

export const metadata: Metadata = {
    title: "Terms of Service",
    description: "The terms that apply when you use the Alevate Spaces website.",
    alternates: { canonical: "/terms" },
};

export default function Page() {
    return <LegalPage title="Terms of Service" sections={TERMS_SECTIONS} />;
}
