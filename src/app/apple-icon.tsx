import { ImageResponse } from "next/og";
import { BRAND_INK, BRAND_PRIMARY } from "@/lib/brand";

/**
 * The iOS home-screen icon.
 *
 * Same mark as `icon.tsx`, drawn larger and with real padding: iOS applies its
 * own rounded mask and renders the tile at a size where a mark filling the
 * full square looks cramped against the corners.
 *
 * No border radius here — the OS mask supplies it, and rounding twice leaves a
 * fringe of the fill colour outside the mask.
 */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: BRAND_PRIMARY,
        }}
      >
        <div style={{ display: "flex", fontSize: 96, fontWeight: 800, letterSpacing: -2, color: BRAND_INK, fontFamily: "Arial, sans-serif" }}>SK</div>
      </div>
    ),
    size,
  );
}
