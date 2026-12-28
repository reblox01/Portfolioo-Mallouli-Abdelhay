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
        <svg width="180" height="180" viewBox="0 0 1000 1000" fill="none">
          <text x="500" y="690" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="560" fontWeight="800" letterSpacing="-30" fill={BRAND_INK}>SK</text>
          <circle cx="845" cy="700" r="42" fill={BRAND_INK} />
        </svg>
      </div>
    ),
    size,
  );
}
