"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { STAGES, TANGLE_ORDER, VENDORS } from "@/lib/vendor-chain";

const HOLD_TANGLE_MS = 1800;

const TANGLE_PATH = TANGLE_ORDER.map((index, step) => {
    const { x, y } = VENDORS[index];
    return `${step === 0 ? "M" : "L"} ${x} ${y}`;
}).join(" ");

/** Four evenly spaced stops: across on wide screens, down on phones. */
const stop = (stage: number) => `${12.5 + stage * 25}%`;

export function VendorChain() {
    const [isResolved, setIsResolved] = useState(false);
    const canvasRef = useRef<HTMLDivElement>(null);
    const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

    // Shows the tangle once it is on screen, then pulls it into one line
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                observer.disconnect();
                timerRef.current = setTimeout(() => setIsResolved(true), HOLD_TANGLE_MS);
            },
            { threshold: 0.6 }
        );
        if (canvasRef.current) observer.observe(canvasRef.current);
        return () => {
            observer.disconnect();
            clearTimeout(timerRef.current);
        };
    }, []);

    const choose = (resolved: boolean) => {
        clearTimeout(timerRef.current);
        setIsResolved(resolved);
    };

    const tabs = [
        { label: "The usual way", resolved: false },
        { label: "With Alevate Spaces", resolved: true },
    ];

    return (
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(ellipse_at_center,rgba(223,177,32,0.10),transparent_70%)]">
            <div className="flex justify-center gap-2 p-5">
                {tabs.map((tab) => (
                    <button
                        key={tab.label}
                        type="button"
                        onClick={() => choose(tab.resolved)}
                        aria-pressed={isResolved === tab.resolved}
                        className={cn(
                            "rounded-full px-5 py-2.5 text-sm md:text-base font-semibold transition-colors",
                            isResolved === tab.resolved
                                ? "bg-primary text-primary-foreground"
                                : "border border-white/15 text-muted-foreground hover:text-foreground"
                        )}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <p className="sr-only">
                Usually you manage an architect, designer, carpenter, fabricator, supplier and contractor yourself.
                With Alevate Spaces one team handles {STAGES.map((stage) => stage.name.toLowerCase()).join(", ")}.
            </p>

            <div ref={canvasRef} aria-hidden="true" className="relative h-[620px] md:h-[480px]">
                <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className={cn(
                        "absolute inset-0 h-full w-full transition-opacity duration-500 motion-reduce:transition-none",
                        isResolved ? "opacity-0" : "opacity-100"
                    )}
                >
                    <path
                        d={TANGLE_PATH}
                        fill="none"
                        stroke="rgba(248,113,113,0.45)"
                        strokeWidth="1.5"
                        strokeDasharray="6 6"
                        vectorEffect="non-scaling-stroke"
                        className="animate-dash"
                    />
                </svg>

                {/* The single line: vertical on phones, horizontal from md up */}
                <span
                    className={cn(
                        "absolute left-[18%] top-[12.5%] bottom-[12.5%] w-1 -translate-x-1/2 rounded-full bg-primary transition-transform duration-700 delay-500 motion-reduce:transition-none",
                        "md:left-[12.5%] md:right-[12.5%] md:top-[42%] md:bottom-auto md:h-1 md:w-auto md:translate-x-0 md:-translate-y-1/2",
                        isResolved ? "scale-100" : "scale-y-0 md:scale-y-100 md:scale-x-0",
                        "origin-top md:origin-left"
                    )}
                />

                {/* The homeowner, stuck in the middle of the tangle */}
                <span
                    className={cn(
                        "absolute left-[58%] top-[43%] z-10 flex h-20 w-20 md:h-24 md:w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-foreground text-lg md:text-xl font-bold text-background transition-all duration-700 motion-reduce:transition-none",
                        isResolved ? "scale-0 opacity-0" : "scale-100 opacity-100"
                    )}
                >
                    You
                </span>

                {VENDORS.map((vendor) => (
                    <span
                        key={vendor.name}
                        className={cn(
                            "absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-red-400/40 bg-[#160d0f] px-4 py-2 text-sm md:text-lg font-medium transition-all duration-1000 ease-[cubic-bezier(.65,0,.25,1)] motion-reduce:transition-none",
                            isResolved
                                ? "left-[18%] top-[var(--stop)] md:left-[var(--stop)] md:top-[42%] scale-50 opacity-0"
                                : "left-[var(--x)] top-[var(--y)]"
                        )}
                        style={{ "--x": `${vendor.x}%`, "--y": `${vendor.y}%`, "--stop": stop(vendor.stage) } as React.CSSProperties}
                    >
                        {vendor.name}
                    </span>
                ))}

                {STAGES.map((stage, index) => (
                    <div
                        key={stage.name}
                        className={cn(
                            "absolute left-[18%] top-[var(--stop)] md:left-[var(--stop)] md:top-[42%] transition-all duration-500 motion-reduce:transition-none",
                            isResolved ? "opacity-100 scale-100" : "opacity-0 scale-50 pointer-events-none"
                        )}
                        style={{ "--stop": stop(index), transitionDelay: isResolved ? `${700 + index * 180}ms` : "0ms" } as React.CSSProperties}
                    >
                        <span className="absolute flex h-16 w-16 md:h-28 md:w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_0_50px_rgba(223,177,32,0.45)]">
                            <stage.icon className="h-7 w-7 md:h-11 md:w-11" />
                        </span>
                        <span className="absolute left-12 -translate-y-1/2 w-[62vw] max-w-xs md:left-0 md:top-20 md:w-52 md:-translate-x-1/2 md:translate-y-0 md:text-center">
                            <span className="block text-xl md:text-2xl font-semibold leading-tight">{stage.name}</span>
                            <span className="mt-1 block text-sm md:text-base text-muted-foreground">{stage.detail}</span>
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
