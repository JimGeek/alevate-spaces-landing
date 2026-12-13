import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CareersSection } from "@/components/CareersSection";
import { Founder } from "@/types";
import { Quote, Linkedin, Hammer, Lightbulb, Users } from "lucide-react";
import Image from "next/image";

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

            {/* 1. Vision Hero Section */}
            <section className="relative pt-40 pb-24 px-6 overflow-hidden flex flex-col items-center text-center">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 bg-[#050505]">
                    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
                </div>

                <div className="container mx-auto">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs md:text-sm text-primary font-medium uppercase tracking-widest mb-8 backdrop-blur-md">
                        <Lightbulb className="w-4 h-4" />
                        Our Vision
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40">
                        Redefining the <br />
                        <span className="text-white">Art of Living.</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
                        "We aren't just building homes; we are constructing an ecosystem where design, technology, and manufacturing converge to create seamless living experiences."
                    </p>
                </div>
            </section>

            {/* 2. Philosophy Section */}
            <section className="py-20 border-y border-white/5 bg-white/[0.02]">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-3 gap-12">
                        <div className="col-span-1 md:col-span-1">
                            <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                                <Hammer className="hidden md:block w-8 h-8 text-primary" />
                                The "Why"
                            </h2>
                            <div className="h-1 w-20 bg-primary mb-6" />
                        </div>
                        <div className="col-span-1 md:col-span-2 space-y-6 text-lg text-muted-foreground leading-relaxed">
                            <p>
                                The construction and interior industry has been fragmented for too long. Homeowners navigate a maze of contractors, designers, and suppliers, often resulting in compromised quality and inflated costs.
                            </p>
                            <p>
                                <strong className="text-foreground">Alevate Spaces</strong> was born from a desire to solve this. By vertically integrating the entire supply chain through our Gigafactory, we bring control back to the creator and value back to the customer.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Meet the Founders (Detailed) */}
            <section className="py-32 container mx-auto px-6 relative">
                <div className="absolute left-0 top-1/4 w-px h-1/2 bg-gradient-to-b from-transparent via-primary/50 to-transparent -ml-6 hidden xl:block" />

                <h2 className="text-4xl font-bold mb-20 text-center md:text-left flex items-center gap-4">
                    <Users className="w-10 h-10 text-primary" />
                    The Visionaries
                </h2>

                <div className="space-y-32">
                    {founders.map((founder, index) => (
                        <div key={founder.id} className={`flex flex-col lg:flex-row gap-16 items-start ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>

                            {/* Visual Side */}
                            <div className="w-full lg:w-5/12 relative">
                                <div className="aspect-[4/5] rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden relative group shadow-2xl shadow-black/50 border border-white/10">
                                    <div className="absolute inset-0 z-0">
                                        <div className="absolute inset-0 bg-zinc-900" />
                                        <Image
                                            src={founder.photo}
                                            alt={founder.name}
                                            fill
                                            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                            sizes="(max-width: 1024px) 100vw, 40vw"
                                        />
                                    </div>
                                    {/* Quote Overlay */}
                                    {founder.vision_quote && (
                                        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 via-black/60 to-transparent backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end z-10">
                                            <Quote className="w-8 h-8 text-primary mb-4" />
                                            <p className="text-lg md:text-xl text-white font-medium italic leading-relaxed translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                                "{founder.vision_quote}"
                                            </p>
                                        </div>
                                    )}
                                </div>
                                {/* Decorative corner */}
                                <div className={`absolute -z-10 top-[-20px] ${index % 2 === 0 ? 'left-[-20px]' : 'right-[-20px]'} w-24 h-24 border-t-2 border-l-2 border-primary/30 rounded-tl-3xl`} />
                            </div>

                            {/* Info Side */}
                            <div className="w-full lg:w-7/12 pt-4">
                                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 border-b border-white/10 pb-8">
                                    <div>
                                        <h3 className="text-5xl font-bold text-foreground mb-2">{founder.name}</h3>
                                        <p className="text-xl text-primary font-medium tracking-wide uppercase">{founder.role}</p>
                                    </div>
                                    <div className="flex gap-4">
                                        {founder.linkedin_url && (
                                            <a href={founder.linkedin_url} target="_blank" rel="noreferrer" aria-label={`${founder.name} on LinkedIn`} className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-foreground hover:text-primary transition-all border border-white/5">
                                                <Linkedin size={20} />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-3 gap-8 mb-10">
                                    <div className="md:col-span-2 text-lg text-muted-foreground leading-relaxed">
                                        {founder.bio}
                                    </div>
                                    <div className="md:col-span-1">
                                        <h4 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4 border-l-2 border-primary pl-3">Expertise</h4>
                                        <ul className="space-y-2">
                                            {founder.expertise?.map((skill, i) => (
                                                <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                                                    {skill}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 4. Careers Section */}
            <CareersSection />

            <Footer />
        </main>
    );
}
