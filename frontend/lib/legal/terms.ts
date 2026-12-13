import { SITE } from "@/lib/site";
import { COMPANY_LINE } from "@/lib/legal/company";
import type { LegalSection } from "@/lib/legal/types";

export const TERMS_SECTIONS: LegalSection[] = [
    {
        heading: "About these terms",
        paragraphs: [
            `This website (alevate.space) is run by ${COMPANY_LINE} ("Alevate Spaces", "we", "us"). By using it you agree to these terms. If you do not agree, please do not use the site.`,
        ],
    },
    {
        heading: "What the site is for",
        paragraphs: [
            "The site gives general information about Alevate Spaces, our brands and our job openings. Nothing on it is an offer to sell or a binding quotation. Products and services are supplied under the separate terms agreed with the relevant brand.",
        ],
    },
    {
        heading: "Brand and third-party websites",
        paragraphs: [
            "Links to our brands' websites and to third-party sites are provided for convenience. Those sites have their own terms and privacy policies. We are not responsible for third-party sites.",
        ],
    },
    {
        heading: "Intellectual property",
        paragraphs: [
            "The content of this site, including text, designs, logos and brand names, belongs to Alevate Spaces or its licensors. You may not copy or use it commercially without our written permission.",
        ],
    },
    {
        heading: "Acceptable use",
        items: [
            "Do not use the site for anything unlawful or abusive.",
            "Do not try to disrupt the site, gain unauthorised access or collect data from it by automated means, other than ordinary search engine indexing.",
            "Do not send false information, someone else's details without permission, or harmful files through the chat or application forms.",
        ],
    },
    {
        heading: "Job applications",
        paragraphs: [
            "Information in an application must be true and yours. Sending an application does not guarantee an interview or a job, and openings may change or close at any time.",
        ],
    },
    {
        heading: "Disclaimer and liability",
        paragraphs: [
            "We try to keep the site accurate and available, but provide it as is, without warranties. To the extent the law allows, we are not liable for indirect or consequential loss arising from use of the site. Nothing here limits any right you have that the law does not allow us to limit.",
        ],
    },
    {
        heading: "Governing law and disputes",
        paragraphs: [
            "These terms are governed by the laws of India. The courts at Vadodara, Gujarat, have exclusive jurisdiction over any dispute arising from them or from your use of the site.",
        ],
    },
    {
        heading: "Changes and contact",
        paragraphs: [
            `We may update these terms; the date at the top shows the latest version. Questions: ${SITE.email} or ${SITE.phone}.`,
        ],
    },
];
