import type { CollectionConfig } from "payload";
import path from "path";
import { anyone } from "@/access/anyone";
import { authenticated } from "@/access/authenticated";

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  admin: {
    useAsTitle: "alt",
    defaultColumns: ["filename", "alt", "mimeType", "filesize", "updatedAt"],
  },
  upload: {
    staticDir: path.resolve(process.cwd(), "public/media"),
    adminThumbnail: "thumbnail",
    imageSizes: [
      {
        name: "thumbnail",
        width: 400,
        height: 300,
        position: "centre",
        formatOptions: {
          format: "webp",
          options: { quality: 85 },
        },
      },
      {
        name: "card",
        width: 768,
        height: 432,
        position: "centre",
        formatOptions: {
          format: "webp",
          options: { quality: 85 },
        },
      },
      {
        name: "tablet",
        width: 1024,
        withoutEnlargement: true,
        formatOptions: {
          format: "webp",
          options: { quality: 85 },
        },
      },
      {
        name: "desktop",
        width: 1600,
        withoutEnlargement: true,
        formatOptions: {
          format: "webp",
          options: { quality: 90 },
        },
      },
    ],
    mimeTypes: [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/svg+xml",
      "image/gif",
      "application/pdf",
    ],
  },
  hooks: {
    beforeChange: [
      ({ data }) => {
        const publicBase = (process.env.R2_PUBLIC_URL || process.env.S3_PUBLIC_URL)?.replace(/\/+$/, "");
        if (publicBase && data?.filename) {
          data.url = `${publicBase}/${data.filename}`;
        }
        return data;
      },
    ],
    afterRead: [
      ({ doc }) => {
        const publicBase = (process.env.R2_PUBLIC_URL || process.env.S3_PUBLIC_URL)?.replace(/\/+$/, "");

        // If a custom R2 / S3 / Supabase CDN public URL is configured, use it as public base
        if (publicBase && doc?.filename) {
          doc.url = `${publicBase}/${doc.filename}`;
        } else if (
          doc?.filename &&
          (!doc.url || (!doc.url.startsWith("http://") && !doc.url.startsWith("https://")))
        ) {
          doc.url = `/media/${doc.filename}`;
        }

        // Ensure responsive derivative sizes have valid public or local fallback URLs
        if (doc?.sizes && typeof doc.sizes === "object") {
          for (const sizeKey of Object.keys(doc.sizes)) {
            const sizeObj = doc.sizes[sizeKey];
            if (publicBase && sizeObj?.filename) {
              sizeObj.url = `${publicBase}/${sizeObj.filename}`;
            } else if (
              sizeObj?.filename &&
              (!sizeObj.url ||
                (!sizeObj.url.startsWith("http://") && !sizeObj.url.startsWith("https://")))
            ) {
              sizeObj.url = `/media/${sizeObj.filename}`;
            }
          }
        }

        return doc;
      },
    ],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      label: "Alt Text",
      admin: {
        description:
          "Required for non-decorative images for accessibility (WCAG AA). Auto-derived from filename on upload if left blank.",
      },
      hooks: {
        beforeValidate: [
          ({ value, siblingData, data }) => {
            if (typeof value === "string" && value.trim().length > 0) {
              return value.trim();
            }
            if (siblingData?.decorative || data?.decorative) {
              return "";
            }
            // Auto-derive readable alt text from filename so initial uploads / quick saves never fail
            const filename = (siblingData?.filename || data?.filename) as string | undefined;
            if (filename && typeof filename === "string") {
              const baseName = filename.replace(/\.[^/.]+$/, "");
              const cleaned = baseName
                .replace(/[-_]+/g, " ")
                .replace(/\b\w/g, (c) => c.toUpperCase())
                .trim();
              return cleaned || "Portfolio media asset";
            }
            return "Portfolio media asset";
          },
        ],
      },
      validate: (value: unknown, { siblingData }: { siblingData?: Record<string, unknown> }) => {
        const isDecorative = Boolean(siblingData?.decorative);
        if (!isDecorative && (!value || typeof value !== "string" || value.trim().length === 0)) {
          return "Alt text is required for non-decorative images.";
        }
        return true;
      },
    },
    {
      name: "decorative",
      type: "checkbox",
      label: "Decorative Image",
      defaultValue: false,
      admin: {
        description:
          "Mark true if this image conveys no information and is purely decorative.",
      },
    },
    {
      name: "caption",
      type: "text",
      label: "Caption",
    },
    {
      name: "credit",
      type: "text",
      label: "Credit / Attribution",
    },
  ],
};
