import { ImageResponse } from "next/og";
import { buildSvg } from "@/lib/export";
import { ICONS } from "@/lib/icons";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

export const alt = `${SITE_NAME}: ${SITE_TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const NEON = "#C8F560";
const showcase = [["heart", "filled"], ["bell", "outline"], ["bookmark", "outline"], ["star", "filled"], ["camera", "outline"], ["home", "outline"], ["search", "outline"], ["truck", "outline"]] as const;

function iconSrc(slug: string, variant: "outline" | "filled") {
  const icon = ICONS.find(item => item.slug === slug)!;
  return `data:image/svg+xml,${encodeURIComponent(buildSvg(icon, { variant, color: NEON, strokeWidth: 1.5, size: 96 }))}`;
}

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0A0A0B", color: "#FAFAFA" }}>
        <div style={{ display: "flex", gap: 28 }}>
          {showcase.map(([slug, variant]) => (
            <img key={slug} src={iconSrc(slug, variant)} width={96} height={96} alt="" />
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 96, fontWeight: 600, letterSpacing: -3 }}>{SITE_NAME}</div>
          <div style={{ fontSize: 40, color: "rgba(250,250,250,.65)" }}>
            {`${ICONS.length} animated icons that react to hover, press and click.`}
          </div>
          <div style={{ fontSize: 28, color: NEON }}>{SITE_URL.replace(/^https?:\/\//, "")}</div>
        </div>
      </div>
    ),
    size,
  );
}
