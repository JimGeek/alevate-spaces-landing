import { VendorChain } from "@/components/VendorChain";

/** Shows the problem (many vendors) against the answer (one connected chain). */
export function OneChain() {
    return (
        <section className="container mx-auto px-6 py-24 md:py-32">
            <h2 className="text-[13vw] md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.95]">
                <span className="strike relative inline-block text-zinc-600">Ten vendors.</span>
                <span className="block text-primary">One team.</span>
            </h2>

            <div className="mt-12 mb-16 grid md:grid-cols-2 gap-8 lg:gap-16 text-lg text-muted-foreground leading-relaxed">
                <p>
                    The construction and interior industry has been fragmented for too long. Homeowners navigate a
                    maze of contractors, designers, and suppliers, often resulting in compromised quality and inflated
                    costs.
                </p>
                <p>
                    <strong className="text-foreground">Alevate Spaces</strong> was born from a desire to solve this.
                    By vertically integrating the entire supply chain through our Gigafactory, we bring control back to
                    the creator and value back to the customer.
                </p>
            </div>

            <VendorChain />
        </section>
    );
}
