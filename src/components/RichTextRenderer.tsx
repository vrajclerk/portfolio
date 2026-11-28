import React from "react";
import { RichText, type JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";

type RichTextData = React.ComponentProps<typeof RichText>["data"];

interface RichTextRendererProps {
  data?: RichTextData | null;
  className?: string;
}

const customConverters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  upload: ({ node }) => {
    const uploadDoc = node.value as unknown as Record<string, unknown> | undefined;
    if (!uploadDoc || typeof uploadDoc !== "object") return null;

    const mimeType = (uploadDoc.mimeType as string) || "";
    const isImage = mimeType.startsWith("image");
    const rawUrl = (uploadDoc.url as string) || "";
    const filename = (uploadDoc.filename as string) || "";

    // Normalize URL
    const url = rawUrl.startsWith("/api/media/file/")
      ? `/media/${filename || rawUrl.replace("/api/media/file/", "")}`
      : rawUrl || (filename ? `/media/${filename}` : "");

    if (!url) return null;

    const alt =
      (node.fields?.alt as string) ||
      (uploadDoc.alt as string) ||
      filename ||
      "Article media asset";
    const caption = (uploadDoc.caption as string) || "";
    const credit = (uploadDoc.credit as string) || "";

    if (!isImage) {
      return (
        <div className="my-6 rounded-2xl border border-border/80 bg-muted/50 p-4 sm:p-5">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
          >
            <span aria-hidden="true">📎</span>
            <span>Download {filename || "Attached Document"}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      );
    }

    const width = typeof uploadDoc.width === "number" ? uploadDoc.width : undefined;
    const height = typeof uploadDoc.height === "number" ? uploadDoc.height : undefined;

    return (
      <figure className="my-8 w-full overflow-hidden rounded-2xl border border-border/80 bg-card/50 dark:bg-[#0c1017]/80 p-2 sm:p-4 shadow-sm">
        <div className="relative flex items-center justify-center w-full overflow-hidden rounded-xl bg-background/40">
          <img
            src={url}
            alt={alt}
            width={width}
            height={height}
            className="max-h-[640px] w-auto h-auto max-w-full rounded-lg object-contain mx-auto block shadow-xs transition-opacity duration-300"
            loading="lazy"
          />
        </div>
        {(caption || credit) && (
          <figcaption className="mt-2.5 text-center text-xs text-muted-foreground font-mono flex items-center justify-center gap-2 flex-wrap px-2">
            {caption && <span>{caption}</span>}
            {caption && credit && <span className="text-border">•</span>}
            {credit && <span className="text-muted-foreground/80 italic">Credit: {credit}</span>}
          </figcaption>
        )}
      </figure>
    );
  },
});

export function RichTextRenderer({ data, className = "" }: RichTextRendererProps) {
  if (!data || typeof data !== "object" || !("root" in data) || !data.root) {
    return null;
  }

  return (
    <div
      className={`prose-content space-y-4 text-base leading-relaxed text-foreground/90 ${className}`}
    >
      <RichText data={data} converters={customConverters} />
    </div>
  );
}
