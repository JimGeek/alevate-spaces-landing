import { SITE } from "@/lib/site";

export const LEGAL_EFFECTIVE_DATE = "13 December 2026";

export const REGISTERED_ADDRESS = `${SITE.streetAddress}, ${SITE.city}, ${SITE.region} ${SITE.postalCode}, India`;

export const COMPANY_LINE = `${SITE.legalName} (CIN ${SITE.cin}), registered at ${REGISTERED_ADDRESS}`;
