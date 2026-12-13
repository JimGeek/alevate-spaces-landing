import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FounderStory } from "@/components/FounderStory";
import { CareersSection } from "@/components/CareersSection";
import { Founder } from "@/types";
import { FoundersHero } from "@/components/FoundersHero";
import { OneChain } from "@/components/OneChain";

export const metadata: Metadata = {
    title: "Founders",
    description:
        "Meet Jimit Shah and Nupur Shah, founders of Alevate Spaces, building a vertically integrated house of brands for construction and interiors. See open careers.",
    alternates: { canonical: "/founders" },
};

const FOUNDERS: Founder[] = [
    {
        id: 1,
        name: "Jimit Shah",
        role: "Founder & Chief of Manufacturing",
        photo: "/founders/Jimit-Profile.png",
        bio: "Building the 'Giga Factory' of the future, Jimit is the visionary force behind Alevate's operational scale. With a deep background in advanced manufacturing and D2C brand aggregation, he is restructuring the construction and interior industry by creating a vertically integrated ecosystem that delivers speed, quality, and innovation.",
        vision_quote: "We aren't just building products; we are building an ecosystem of owning a home that is seamless, smart, and beautiful.",
        linkedin_url: "https://www.linkedin.com/in/jimit-shah-3861aa113/",
        expertise: ["Advanced Manufacturing", "D2C Brand Aggregation", "Vertical Integration", "Ecosystem Design"],
        order: 1,
    },
    {
        id: 2,
        name: "Nupur Shah",
        role: "Co-Founder & Head of Design",
        photo: "/founders/nupur-profile.png",
        bio: "An architect with a philosophy rooted in the harmony of space and form. Nupur brings a rich portfolio of award-winning spatial design to Alevate. She leads the design language of our brands, ensuring that every product — from furniture to lighting — adheres to a standard of aesthetic purity and functional elegance.",
        vision_quote: "Design is the silent ambassador of your brand. At Alevate, we ensure that ambassador speaks the language of elegance and utility.",
        linkedin_url: "https://www.linkedin.com/in/nupurshah-thh/",
        expertise: ["Spatial Architecture", "Interior Design", "Brand Aesthetics", "Material Curation"],
        order: 2,
    },
];

export default async function FoundersPage() {
    const founders = FOUNDERS;

    return (
        <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
            <Navbar />

            <FoundersHero />

            <OneChain />

            {/* Meet the Founders */}
            <FounderStory founders={founders} />

            {/* Careers */}
            <CareersSection />

            <Footer />
        </main>
    );
}
