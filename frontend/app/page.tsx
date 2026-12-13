import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { BrandShowcase } from "@/components/BrandShowcase";
import { Footer } from "@/components/Footer";
import { Brand } from "@/types";
import { fetchBrands } from "@/lib/brands";
import type { Metadata } from "next";

// Rebuilt in the background at most once a minute, so visitors get a cached page
export const revalidate = 60;

export const metadata: Metadata = { alternates: { canonical: "/" } };

async function getBrands(): Promise<Brand[]> {
  try {
    return await fetchBrands();
  } catch (error) {
    console.error("Could not load brands:", error);
    // While the site is serving, fail the refresh so the last good page stays
    // cached instead of being replaced by one with no brands.
    const isServing = process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build";
    if (isServing) throw error;
    return [];
  }
}

export default async function Home() {
  const brands = await getBrands();

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <Hero />

      {/* Brands Section */}
      <BrandShowcase brands={brands} />

      {/* Footer */}
      <Footer />
    </main>
  );
}
