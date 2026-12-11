import { cn } from "@/lib/utils";

/** Icons available as SVG files in /public/icons. Everything else gets a monogram badge. */
const FILE_ICONS = new Set([
  "react",
  "nodejs",
  "express",
  "mongodb",
  "javascript",
  "html5",
  "css",
  "wordpress",
  "git",
  "mysql",
  "postgresql",
  "linux",
  "apache",
  "google",
  "openai",
]);

/** Monogram badges for tools & concepts without a usable open logo. */
const MONOGRAMS: Record<string, { label: string; from: string; to: string }> = {
  koha: { label: "K", from: "#7c4a22", to: "#c47f45" },
  dspace: { label: "D", from: "#244c6e", to: "#4f9bc8" },
  marc: { label: "M", from: "#6d2a3a", to: "#c04b64" },
  opac: { label: "O", from: "#3f3a6d", to: "#8b82d8" },
  ddc: { label: "DDC", from: "#5a3d1f", to: "#c9a06a" },
  rda: { label: "RDA", from: "#334d3a", to: "#6faa7f" },
  subject: { label: "SH", from: "#4b3a2a", to: "#a98462" },
  catalogue: { label: "C", from: "#4a2c5a", to: "#9a6fb8" },
  circulation: { label: "↺", from: "#1f4d4a", to: "#54a89f" },
  collection: { label: "▤", from: "#5a4320", to: "#c2a05a" },
  reference: { label: "R", from: "#3c3c55", to: "#7f7fa8" },
  digitization: { label: "◫", from: "#234a5a", to: "#5fa3bd" },
  pubmed: { label: "Pm", from: "#153f63", to: "#3f8dc4" },
  jstor: { label: "JSTOR", from: "#4a1d1d", to: "#a64b4b" },
  ieee: { label: "IEEE", from: "#0b3e66", to: "#3f7fb3" },
  database: { label: "DB", from: "#2e3d2a", to: "#6f9c63" },
  search: { label: "⌕", from: "#4b3a20", to: "#b08a4e" },
  web: { label: "</>", from: "#5a2a33", to: "#c05a70" },
  repository: { label: "⌂", from: "#3a3a1f", to: "#a3a35a" },
  ai: { label: "✦", from: "#4a2450", to: "#a869c0" },
  library: { label: "▦", from: "#4a3320", to: "#b08550" },
};

export function TechIcon({
  icon,
  size = 20,
  className,
  rounded = "full",
}: {
  icon: string;
  size?: number;
  className?: string;
  rounded?: "full" | "md";
}) {
  const mono = MONOGRAMS[icon];
  if (!mono && FILE_ICONS.has(icon)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`/icons/${icon}.svg`}
        alt=""
        width={size}
        height={size}
        className={cn("object-contain", className)}
        style={{ width: size, height: size }}
        loading="lazy"
      />
    );
  }
  const badge = mono ?? { label: "•", from: "#6b4a2a", to: "#b08550" };
  return (
    <span
      aria-hidden="true"
      className={cn("inline-flex shrink-0 items-center justify-center font-bold text-white", rounded === "full" ? "rounded-full" : "rounded-md", className)}
      style={{
        width: size,
        height: size,
        fontSize: Math.max(7, size * (badge.label.length > 2 ? 0.26 : badge.label.length > 1 ? 0.34 : 0.46)),
        background: `linear-gradient(135deg, ${badge.from}, ${badge.to})`,
        boxShadow: "inset 0 1px 1px rgba(255,255,255,0.45), inset 0 -2px 4px rgba(0,0,0,0.25)",
        letterSpacing: badge.label.length > 2 ? "-0.04em" : "0",
      }}
    >
      {badge.label}
    </span>
  );
}
