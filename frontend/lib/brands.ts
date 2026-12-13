import { Brand } from "@/types";

/** How long a fetched brand list is reused before being refreshed, in seconds. */
export const BRANDS_REVALIDATE_SECONDS = 60;

export async function fetchBrands(): Promise<Brand[]> {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
    const res = await fetch(`${apiUrl}/api/v1/brands/public/brands/`, {
        next: { revalidate: BRANDS_REVALIDATE_SECONDS },
    });
    if (!res.ok) throw new Error(`Failed to fetch brands: ${res.status}`);
    const json = await res.json();

    // Handle EnvelopeJSONRenderer ( { success: true, data: [...] } )
    const payload = json.data !== undefined ? json.data : json;
    return Array.isArray(payload) ? payload : (payload.results || []);
}
