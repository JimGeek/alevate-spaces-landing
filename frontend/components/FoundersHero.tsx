import Image from "next/image";

export function FoundersHero() {
    return (
        <section className="relative flex min-h-[88vh] items-end md:items-center overflow-hidden">
            <Image
                src="/images/interior-dusk.jpg"
                alt=""
                fill
                loading="eager"
                fetchPriority="high"
                sizes="100vw"
                className="object-cover object-[75%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent md:bg-gradient-to-r md:from-background md:via-background/75" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />

            <div className="relative container mx-auto px-6 pt-40 pb-20">
                <h1 className="max-w-2xl text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.95]">
                    Redefining the Art of Living.
                </h1>
                <p className="mt-8 max-w-xl text-lg md:text-2xl font-light leading-relaxed text-zinc-300">
                    &ldquo;We aren&apos;t just building homes; we are constructing an ecosystem where design,
                    technology, and manufacturing converge to create seamless living experiences.&rdquo;
                </p>
            </div>
        </section>
    );
}
