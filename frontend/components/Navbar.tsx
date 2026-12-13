"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import dynamic from "next/dynamic";

// Loaded on first use so it stays out of the initial page bundle
const ContactModal = dynamic(() => import("@/components/ContactModal").then((m) => m.ContactModal), {
    ssr: false,
});

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);
    const [hasOpenedContact, setHasOpenedContact] = useState(false);

    const openContactModal = () => {
        setHasOpenedContact(true);
        setIsContactModalOpen(true);
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Brands", href: "/#brands" },
        { name: "Founders", href: "/founders" },
    ];

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <>
            <nav
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
                    isScrolled ? "bg-background/80 backdrop-blur-md border-border/40 py-4" : "bg-transparent py-6"
                )}
            >
                <div className="container mx-auto px-6 flex items-center justify-between">
                    <Link
                        href="/"
                        onClick={scrollToTop}
                        className="text-2xl font-bold tracking-tighter text-foreground flex items-baseline"
                    >
                        ALEVATE<span className="w-2 h-2 rounded-full bg-primary mx-1 inline-block"></span>SPACES
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/#brands" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Brands</Link>
                        <Link href="/founders" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Founders</Link>
                        <button
                            onClick={openContactModal}
                            className="px-5 py-2 text-sm font-semibold bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors"
                        >
                            Get in Touch
                        </button>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden text-foreground"
                        aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMobileMenuOpen}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border p-6 flex flex-col space-y-4 shadow-2xl">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-lg font-medium text-foreground hover:text-primary"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <button
                            onClick={() => {
                                setIsMobileMenuOpen(false);
                                openContactModal();
                            }}
                            className="w-full px-5 py-3 text-lg font-semibold bg-primary text-primary-foreground rounded-lg"
                        >
                            Get in Touch
                        </button>
                    </div>
                )}
            </nav>

            {/* Contact Modal */}
            {hasOpenedContact && (
                <ContactModal
                    isOpen={isContactModalOpen}
                    onClose={() => setIsContactModalOpen(false)}
                />
            )}
        </>
    );
}
