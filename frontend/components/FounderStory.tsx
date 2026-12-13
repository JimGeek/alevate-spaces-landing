"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Linkedin } from "lucide-react";
import { Founder } from "@/types";
import { cn } from "@/lib/utils";

/** The portrait stays in place while each founder's story scrolls past it. */
export function FounderStory({ founders }: { founders: Founder[] }) {
    const [activeId, setActiveId] = useState(founders[0]?.id);
    const listRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries
                    .filter((entry) => entry.isIntersecting)
                    .forEach((entry) => setActiveId(Number((entry.target as HTMLElement).dataset.founder)));
            },
            // A founder becomes current when their story crosses the middle of the screen
            { rootMargin: "-50% 0px -50% 0px" }
        );
        listRef.current?.querySelectorAll("[data-founder]").forEach((node) => observer.observe(node));
        return () => observer.disconnect();
    }, []);

    return (
        <div className="lg:grid lg:grid-cols-2">
            <div className="hidden lg:block sticky top-0 h-screen bg-black">
                {founders.map((founder) => (
                    <Image
                        key={founder.id}
                        src={founder.photo}
                        alt={founder.name}
                        fill
                        sizes="50vw"
                        className={cn(
                            "object-cover object-top transition-opacity duration-500 motion-reduce:transition-none",
                            founder.id === activeId ? "opacity-100" : "opacity-0"
                        )}
                    />
                ))}
            </div>

            <div ref={listRef}>
                {founders.map((founder) => (
                    <section
                        key={founder.id}
                        data-founder={founder.id}
                        className="flex flex-col justify-center px-6 py-16 lg:min-h-screen lg:px-[7vw] lg:py-24"
                    >
                        <div className="relative mb-8 aspect-square w-full max-w-md overflow-hidden rounded-2xl bg-black lg:hidden">
                            <Image
                                src={founder.photo}
                                alt={founder.name}
                                fill
                                sizes="(max-width: 1023px) 100vw, 1px"
                                className="object-cover object-top"
                            />
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{founder.name}</h2>
                        <p className="mt-2 text-muted-foreground">{founder.role}</p>

                        {founder.vision_quote && (
                            <blockquote className="my-8 text-2xl md:text-3xl font-light leading-snug">
                                &ldquo;{founder.vision_quote}&rdquo;
                            </blockquote>
                        )}

                        <p className="max-w-prose text-muted-foreground leading-relaxed">{founder.bio}</p>

                        <ul className="mt-8 max-w-prose">
                            {founder.expertise?.map((skill) => (
                                <li key={skill} className="border-b border-white/10 py-3">{skill}</li>
                            ))}
                        </ul>

                        {founder.linkedin_url && (
                            <a
                                href={founder.linkedin_url}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-8 inline-flex items-center gap-2 self-start font-medium hover:text-primary transition-colors"
                            >
                                <Linkedin size={18} />
                                {founder.name.split(" ")[0]} on LinkedIn
                            </a>
                        )}
                    </section>
                ))}
            </div>
        </div>
    );
}
