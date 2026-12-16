import Image from "next/image";
import type { ReactNode } from "react";
import type { AssetDescriptor } from "@/lib/asset-manifest";

export type MediaAspect = "16/10" | "4/3" | "4/4.3" | "square" | "video";

export interface MediaFrameProps {
  asset?: AssetDescriptor;
  alt: string;
  aspect?: MediaAspect;
  sizes?: string;
  priority?: boolean;
  frameHeader?: {
    leftLabel: string;
    rightLabel?: string;
  };
  frameFooter?: {
    leftLabel: string;
    rightLabel?: string;
    accentRight?: boolean;
  };
  browserChrome?: {
    url: string;
    indexLabel?: string;
  };
  fallbackContent?: ReactNode;
  className?: string;
  imageClassName?: string;
}

const ASPECT_CLASSES: Record<MediaAspect, string> = {
  "16/10": "aspect-[16/10]",
  "4/3": "aspect-[4/3]",
  "4/4.3": "aspect-[4/4.3]",
  square: "aspect-square",
  video: "aspect-video",
};

export function MediaFrame({
  asset,
  alt,
  aspect = "16/10",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  frameHeader,
  frameFooter,
  browserChrome,
  fallbackContent,
  className = "",
  imageClassName = "",
}: MediaFrameProps) {
  const hasRealImage = Boolean(
    asset?.exists && asset.publicUrl && asset.kind === "image"
  );

  return (
    <div
      className={`editorial-plate overflow-hidden rounded-sm ${className}`}
    >
      {browserChrome && (
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3.5 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          </div>
          <span className="truncate font-mono-tech text-[11px] text-[var(--text-secondary)]">
            {browserChrome.url}
          </span>
          {browserChrome.indexLabel && (
            <span className="shrink-0 font-mono-tech text-[11px] text-[var(--accent)]">
              {browserChrome.indexLabel}
            </span>
          )}
        </div>
      )}

      {frameHeader && (
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-4 py-3 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
          <span>{frameHeader.leftLabel}</span>
          {frameHeader.rightLabel && <span>{frameHeader.rightLabel}</span>}
        </div>
      )}

      <div
        className={`relative w-full overflow-hidden bg-[var(--bg-primary)] ${ASPECT_CLASSES[aspect]}`}
      >
        {hasRealImage && asset?.publicUrl ? (
          <Image
            src={asset.publicUrl}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className={`object-cover ${imageClassName}`}
          />
        ) : fallbackContent ? (
          <div className="h-full w-full">{fallbackContent}</div>
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-[var(--bg-surface)] p-5">
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              <span>MEDIA SLOT</span>
              <span>{asset?.kind === "3d" ? "3D / FALLBACK" : "ASSET PENDING"}</span>
            </div>
            <div className="my-auto space-y-2 py-4">
              <div className="h-2.5 w-1/3 bg-[var(--bg-surface-hover)]" />
              <div className="h-7 w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 flex items-center">
                <span className="truncate font-mono-tech text-[10px] text-[var(--text-secondary)]">
                  {asset?.expectedPath ?? "public/images/"}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1">
                <div className="h-10 border border-[var(--border-hairline)] bg-[var(--bg-primary)]" />
                <div className="h-10 border border-[var(--border-hairline)] bg-[var(--bg-primary)]" />
                <div className="h-10 border border-[var(--border-hairline)] bg-[var(--bg-primary)]" />
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              <span>AWAITING MEDIA</span>
              <span className="text-[var(--accent)]">READY</span>
            </div>
          </div>
        )}
      </div>

      {frameFooter && (
        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] px-4 py-3 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
          <span>{frameFooter.leftLabel}</span>
          {frameFooter.rightLabel && (
            <span
              className={
                frameFooter.accentRight ? "text-[var(--accent)]" : undefined
              }
            >
              {frameFooter.rightLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
