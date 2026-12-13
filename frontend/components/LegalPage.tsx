import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LEGAL_EFFECTIVE_DATE } from "@/lib/legal/company";
import type { LegalSection } from "@/lib/legal/types";

export function LegalPage({ title, sections }: { title: string; sections: LegalSection[] }) {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />
            <article className="container mx-auto max-w-3xl px-6 pt-40 pb-24">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">{title}</h1>
                <p className="text-sm text-muted-foreground mb-12">Effective {LEGAL_EFFECTIVE_DATE}</p>
                {sections.map((section) => (
                    <section key={section.heading} className="mb-10 space-y-4 text-muted-foreground leading-relaxed">
                        <h2 className="text-2xl font-semibold text-foreground">{section.heading}</h2>
                        {section.items && (
                            <ul className="list-disc pl-6 space-y-2">
                                {section.items.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        )}
                        {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </section>
                ))}
            </article>
            <Footer />
        </main>
    );
}
