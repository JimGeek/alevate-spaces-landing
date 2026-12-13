import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: 80,
                    background: "#09090b",
                    color: "#fafafa",
                }}
            >
                <div style={{ fontSize: 34, letterSpacing: 8, color: "#dfb120" }}>ALEVATE SPACES</div>
                <div style={{ fontSize: 96, fontWeight: 700, marginTop: 24 }}>House of D2C Brands</div>
                <div style={{ fontSize: 44, marginTop: 16, color: "#a1a1aa" }}>
                    for Construction and Interior Industry
                </div>
            </div>
        ),
        size
    );
}
