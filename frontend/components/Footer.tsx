import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
    return (
        <footer id="contact" className="py-12 border-t border-white/5 bg-[#050505]">
            <div className="container px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
                    <div className="text-center md:text-left">
                        <h3 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">Ready to Elevate?</h3>
                        <p className="text-muted-foreground mb-6 max-w-md">
                            Join us in reshaping the future of construction and living.
                        </p>

                        <div className="space-y-2 text-muted-foreground">
                            <p className="flex items-center gap-2 justify-center md:justify-start hover:text-primary transition-colors cursor-pointer">
                                <span className="font-semibold text-white">Email:</span> <a href="mailto:contact@alevate.space">contact@alevate.space</a>
                            </p>
                            <p className="flex items-center gap-2 justify-center md:justify-start hover:text-primary transition-colors cursor-pointer">
                                <span className="font-semibold text-white">Phone:</span> <a href="tel:+918690062814">+91 86900 62814</a>
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col items-center md:items-end gap-6">
                        <div className="text-right text-sm text-muted-foreground">
                            <p>Proudly built in <span className="text-white hover:text-primary transition-colors cursor-default">Vadodara, Gujarat</span>.</p>
                            <p className="mt-1">Make in India 🇮🇳</p>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 text-center flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-sm text-muted-foreground space-y-1">
                        <p>© 2026 Alevate Spaces Private Limited. All rights reserved.</p>
                        <p>
                            <a href="https://www.contentos.social" className="hover:text-white transition-colors">ContentOS</a>{' '}
                            by Alevate Spaces Private Limited
                        </p>
                    </div>
                    <div className="flex gap-6 text-sm text-muted-foreground">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                        <a href={SITE.linkedin} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
