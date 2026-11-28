import React from "react";
import Image from "next/image";
import type { Media } from "@/payload-types";

interface BlogCoverHeroProps {
  coverImage: Media | null;
  normalizedCoverUrl: string | null;
  postTitle: string;
}

export function BlogCoverHero({
  coverImage,
  normalizedCoverUrl,
  postTitle,
}: BlogCoverHeroProps) {
  if (!coverImage || !normalizedCoverUrl) {
    return null;
  }

  const isCoverImagePdf = Boolean(
    coverImage?.mimeType === "application/pdf" ||
      coverImage?.filename?.toLowerCase().endsWith(".pdf") ||
      coverImage?.url?.toLowerCase().endsWith(".pdf")
  );

  // PDF Document Viewer Attachment
  if (isCoverImagePdf) {
    return (
      <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-border/80 bg-muted/60 dark:bg-muted/30 p-5 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-600 dark:text-red-400">
            <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9.5 8.5h-1V15H7V9h2.5c.83 0 1.5.67 1.5 1.5s-.67 1-1.5 1zm5 3.5h-2.5V9H14c.83 0 1.5.67 1.5 1.5v3c0 .83-.67 1.5-1.5 1.5zm3.5-3.5H17V15h-1.5V9H18v1.5h-1v1h1zM8.5 10v1h1c.28 0 .5-.22.5-.5s-.22-.5-.5-.5h-1zm4.5 1.5v2c0 .28.22.5.5.5h.5V11h-.5c-.28 0-.5.22-.5.5z" />
            </svg>
          </div>
          <div>
            <h2 className="font-semibold text-foreground text-sm sm:text-base">
              Attached Slide Deck / Document
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              PDF presentation uploaded with this article
            </p>
          </div>
        </div>
        <a
          href={normalizedCoverUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 shadow-xs"
        >
          <span>View PDF</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    );
  }

  const width = typeof coverImage.width === "number" ? coverImage.width : null;
  const height = typeof coverImage.height === "number" ? coverImage.height : null;
  const aspectRatio = width && height ? width / height : null;
  const isPortrait = aspectRatio !== null && aspectRatio < 0.95;
  const isSquare = aspectRatio !== null && aspectRatio >= 0.95 && aspectRatio <= 1.05;
  const altText = coverImage.alt || postTitle;

  return (
    <figure className="mt-8 w-full">
      {isPortrait || isSquare ? (
        /* Portrait / Square Adaptive Ambient Frame: 100% visible, zero cropping */
        <div className="relative w-full overflow-hidden rounded-2xl border border-border/80 bg-card/70 dark:bg-[#0c1017]/90 shadow-lg p-3 sm:p-6 md:p-8 flex items-center justify-center min-h-[360px] max-h-[700px]">
          {/* Subtle Blurred Ambient Backdrop */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <Image
              src={normalizedCoverUrl}
              alt=""
              fill
              sizes="100vw"
              className="object-cover blur-3xl opacity-25 dark:opacity-20 scale-125"
            />
            <div className="absolute inset-0 bg-background/60 dark:bg-black/50 backdrop-blur-md" />
          </div>

          {/* Foreground Uncropped Image */}
          <div className="relative z-10 flex flex-col items-center max-h-[640px] max-w-full">
            <img
              src={normalizedCoverUrl}
              alt={altText}
              className="max-h-[560px] sm:max-h-[620px] max-w-full h-auto w-auto rounded-xl object-contain shadow-2xl border border-border/60"
              loading="eager"
            />
          </div>

          {/* Full Resolution Inspect Button */}
          <a
            href={normalizedCoverUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-background/80 dark:bg-[#131720]/80 backdrop-blur-md border border-border/80 px-3 py-1.5 text-[11px] font-mono font-medium text-foreground hover:border-accent hover:text-accent transition-all shadow-xs"
            title="Inspect full resolution original"
            aria-label="Open original image in full resolution"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
            </svg>
            <span className="hidden xs:inline">Original Res</span>
          </a>
        </div>
      ) : (
        /* Landscape Adaptive Hero: Preserves Natural Aspect Ratio */
        <div
          className="relative w-full overflow-hidden rounded-2xl border border-border/80 bg-muted/60 dark:bg-muted/20 shadow-md group"
          style={{
            aspectRatio: aspectRatio ? `${width} / ${height}` : "16 / 9",
            maxHeight: "580px",
          }}
        >
          <Image
            src={normalizedCoverUrl}
            alt={altText}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
            className="object-cover object-center"
            quality={90}
            priority
          />

          {/* Full Resolution Inspect Button */}
          <a
            href={normalizedCoverUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-background/85 dark:bg-[#131720]/85 backdrop-blur-md border border-border/80 px-3 py-1.5 text-[11px] font-mono font-medium text-foreground hover:border-accent hover:text-accent transition-all shadow-xs opacity-90 group-hover:opacity-100"
            title="Inspect full resolution original"
            aria-label="Open original image in full resolution"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
            </svg>
            <span className="hidden xs:inline">Original Res</span>
          </a>
        </div>
      )}

      {/* Caption & Credit Attribution */}
      {(coverImage.caption || coverImage.credit) && (
        <figcaption className="mt-2.5 px-2 text-center text-xs text-muted-foreground font-mono flex items-center justify-center gap-2 flex-wrap">
          {coverImage.caption && <span>{coverImage.caption}</span>}
          {coverImage.caption && coverImage.credit && <span className="text-border">•</span>}
          {coverImage.credit && (
            <span className="text-muted-foreground/80 italic">Credit: {coverImage.credit}</span>
          )}
        </figcaption>
      )}
    </figure>
  );
}

