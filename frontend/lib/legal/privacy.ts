import { SITE } from "@/lib/site";
import { COMPANY_LINE, REGISTERED_ADDRESS } from "@/lib/legal/company";
import type { LegalSection } from "@/lib/legal/types";

export const PRIVACY_SECTIONS: LegalSection[] = [
    {
        heading: "Who we are",
        paragraphs: [
            `This website (alevate.space) is run by ${COMPANY_LINE} ("Alevate Spaces", "we", "us"). This policy explains what personal data we collect through it, why, and what you can ask us to do with it.`,
        ],
    },
    {
        heading: "What we collect",
        items: [
            "Chat: the name you enter, the messages you send and a random visitor ID that lets your conversation continue.",
            "Job applications: your name, email address, phone number, years of experience, LinkedIn profile, cover letter and resume.",
            "Enquiries by phone, email or WhatsApp: your contact details and whatever you tell us.",
            "Analytics: we use Google Analytics to learn how the site is used, such as pages viewed, device and browser type and approximate location. It sets cookies in your browser.",
            "Technical data: our hosting providers record standard request information, such as your IP address, to deliver and protect the site.",
        ],
    },
    {
        heading: "Why we use it",
        items: [
            "To answer your enquiry or chat.",
            "To assess your job application and contact you about it.",
            "To run, secure and improve the website.",
            "To meet legal obligations.",
        ],
        paragraphs: [
            "We use your contact details only to reply to you or to process your application. We do not use them for marketing, and we do not sell your personal data.",
            "We process this data with your consent, which you give when you send it to us, or as otherwise permitted by law.",
        ],
    },
    {
        heading: "Who receives it",
        items: [
            "Our own brands: job applications, and enquiries that concern a particular brand, are shared with that Alevate Spaces brand. Applications are not shared outside our brands.",
            "Service providers that run the website and our systems for us, including hosting, content delivery and analytics providers such as Vercel, Cloudflare and Google. Some of them may process data outside India.",
            "Authorities or courts, where the law requires it.",
        ],
    },
    {
        heading: "How long we keep it",
        items: [
            "Job applications: 12 months.",
            "Chat and enquiry records: 24 months.",
        ],
        paragraphs: ["We may keep data longer where the law requires it or to deal with a dispute."],
    },
    {
        heading: "Cookies and browser storage",
        paragraphs: [
            "Google Analytics uses cookies. The chat stores your visitor ID and conversation number in your browser. You can block or delete these in your browser settings, though the chat may then not remember your conversation.",
        ],
    },
    {
        heading: "Your rights",
        paragraphs: [
            `Under applicable law, including India's Digital Personal Data Protection Act, 2023, you may ask to see the personal data we hold about you, correct or delete it, withdraw your consent, nominate someone to act for you, and raise a complaint. Write to ${SITE.email}. Withdrawing consent does not affect what was done before.`,
        ],
    },
    {
        heading: "Security and children",
        paragraphs: [
            "We take reasonable measures to protect personal data, but no method of sending or storing data is completely secure.",
            "This website is not meant for people under 18, and we do not knowingly collect their data.",
        ],
    },
    {
        heading: "Grievance officer",
        paragraphs: [
            `${SITE.grievanceOfficer}, ${SITE.legalName}, ${REGISTERED_ADDRESS}. Email: ${SITE.email}. Phone: ${SITE.phone}.`,
            "If you are not satisfied with our response, you may approach the Data Protection Board of India as the law provides.",
        ],
    },
    {
        heading: "Changes",
        paragraphs: ["We may update this policy. The date at the top shows the latest version."],
    },
];
