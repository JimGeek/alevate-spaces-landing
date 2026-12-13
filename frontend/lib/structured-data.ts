import { SITE } from "@/lib/site";

export const ORGANIZATION_JSON_LD = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    logo: `${SITE.url}/assets/logo-mark.png`,
    description: SITE.description,
    email: SITE.email,
    telephone: SITE.phone,
    address: {
        "@type": "PostalAddress",
        addressLocality: SITE.city,
        addressRegion: SITE.region,
        addressCountry: SITE.country,
    },
};
