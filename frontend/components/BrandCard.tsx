import { Brand } from "@/types";
import Link from "next/link";
import Image from "next/image";
import { getImageUrl } from "@/lib/utils";

const COMING_SOON_STAGE = "Pre-launch";

export function BrandCard({ brand }: { brand: Brand }) {
    const since = brand.launch_date ? new Date(brand.launch_date).getFullYear() : null;
    const isComingSoon = brand.stage?.name === COMING_SOON_STAGE;

    const card = (
        <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] text-foreground transition-colors duration-300 group-hover:border-primary/40">
            {/* Banners carry their own lettering, so nothing is laid over them */}
            <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
                <Image
                    src={getImageUrl(brand.hero_image) || "/placeholder-brand.jpg"}
                    alt={brand.name}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
            </div>

            <div className="flex flex-1 flex-col gap-4 p-5">
                <div className="flex items-center gap-3">
                    {brand.logo && (
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white">
                            <Image
                                src={getImageUrl(brand.logo)}
                                alt=""
                                fill
                                className="object-contain p-1"
                                sizes="48px"
                            />
                        </div>
                    )}
                    <div className="min-w-0">
                        <h3 className="text-xl font-semibold leading-tight tracking-tight">{brand.name}</h3>
                        <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                            {brand.stage && (
                                <>
                                    <span
                                        aria-hidden="true"
                                        className="h-2 w-2 rounded-full"
                                        style={{ backgroundColor: brand.stage.color }}
                                    />
                                    {isComingSoon ? "Opening soon" : brand.stage.name}
                                </>
                            )}
                            {since && <span>{brand.stage ? "since" : "Since"} {since}</span>}
                        </p>
                    </div>
                </div>

                <div className="flex-1">
                    <p className="font-medium leading-snug">{brand.one_liner}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">{brand.description}</p>
                </div>

                {brand.domain && (
                    <span className="self-start border-b-2 border-primary text-sm font-semibold">
                        Visit website
                    </span>
                )}
            </div>
        </article>
    );

    if (!brand.domain) return card;

    return (
        <Link href={brand.domain} target="_blank" className="group block h-full rounded-2xl">
            {card}
        </Link>
    );
}
