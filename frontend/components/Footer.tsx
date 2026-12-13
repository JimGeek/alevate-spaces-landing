import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { fetchBrands } from "@/lib/brands";
import { REGISTERED_ADDRESS } from "@/lib/legal/company";
import { Brand } from "@/types";

const PHONE_DIGITS = SITE.phone.replace(/\D/g, "");

const COMPANY_LINKS = [
    { label: "Our brands", href: "/#brands" },
    { label: "Founders", href: "/founders" },
    { label: "Careers", href: "/founders#careers" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
];

const CONTACT_ACTIONS = [
    { label: "Chat on WhatsApp", href: `https://wa.me/${PHONE_DIGITS}`, icon: MessageCircle, isPrimary: true },
    { label: "Call us", href: `tel:+${PHONE_DIGITS}`, icon: Phone, isPrimary: false },
    { label: "Email us", href: `mailto:${SITE.email}`, icon: Mail, isPrimary: false },
];

async function getFooterBrands(): Promise<Brand[]> {
    try {
        const brands = await fetchBrands();
        return brands.filter((brand) => brand.domain);
    } catch (error) {
        // The footer is secondary: render it without the brand column
        console.error("Footer could not load brands:", error);
        return [];
    }
}

const linkClass = "text-muted-foreground hover:text-primary transition-colors";

export async function Footer() {
    const brands = await getFooterBrands();

    return (
        <footer id="contact" className="relative overflow-hidden border-t border-white/10 bg-[#050505]">
            <div
                aria-hidden="true"
                className="absolute left-1/2 top-0 h-72 w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[110px]"
            />

            <div className="relative container mx-auto px-6 pt-24">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-16 border-b border-white/10">
                    <div>
                        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">Ready to Elevate?</h2>
                        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-xl">
                            Join us in reshaping the future of construction and living.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {CONTACT_ACTIONS.map((action) => (
                            <a
                                key={action.label}
                                href={action.href}
                                className={
                                    action.isPrimary
                                        ? "inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                                        : "inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold hover:border-primary/60 transition-colors"
                                }
                            >
                                <action.icon size={18} />
                                {action.label}
                            </a>
                        ))}
                    </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 py-16">
                    {brands.length > 0 && (
                        <nav aria-label="Brands" className="lg:col-span-4">
                            <h3 className="font-semibold mb-5">Brands</h3>
                            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
                                {brands.map((brand) => (
                                    <li key={brand.id}>
                                        <a href={brand.domain} target="_blank" rel="noreferrer" className={linkClass}>
                                            {brand.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    )}

                    <nav aria-label="Company" className="lg:col-span-3">
                        <h3 className="font-semibold mb-5">Company</h3>
                        <ul className="space-y-3">
                            {COMPANY_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className={linkClass}>{link.label}</Link>
                                </li>
                            ))}
                            <li>
                                <a href={SITE.linkedin} target="_blank" rel="noreferrer" className={linkClass}>
                                    LinkedIn
                                </a>
                            </li>
                        </ul>
                    </nav>

                    <div className="lg:col-span-5">
                        <h3 className="font-semibold mb-5">Visit or write</h3>
                        <address className="not-italic space-y-3 text-muted-foreground">
                            <p className="max-w-sm leading-relaxed">{REGISTERED_ADDRESS}</p>
                            <p><a href={`mailto:${SITE.email}`} className={linkClass}>{SITE.email}</a></p>
                            <p><a href={`tel:+${PHONE_DIGITS}`} className={linkClass}>{SITE.phone}</a></p>
                        </address>
                    </div>
                </div>

                {/* Oversized wordmark, sized to the viewport so it always fits */}
                <p
                    aria-hidden="true"
                    className="select-none whitespace-nowrap text-center text-[11vw] 2xl:text-[10.5rem] font-bold leading-none tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white/25 to-white/[0.03]"
                >
                    ALEVATE<span className="inline-block h-[0.12em] w-[0.12em] rounded-full bg-primary mx-[0.08em]" />SPACES
                </p>

                <div className="flex flex-col md:flex-row justify-between items-center gap-3 border-t border-white/10 py-8 pr-0 md:pr-20 text-sm text-muted-foreground text-center">
                    <p>© 2026 {SITE.legalName}. All rights reserved.</p>
                    <p>
                        <a href="https://www.contentos.social" className="hover:text-white transition-colors">ContentOS</a>
                        {" "}by {SITE.legalName}
                    </p>
                    <p>Proudly built in {SITE.city}, {SITE.region}. Make in India 🇮🇳</p>
                </div>
            </div>
        </footer>
    );
}
