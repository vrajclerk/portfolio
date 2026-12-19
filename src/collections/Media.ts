import type { CollectionConfig } from "payload";
import path from "path";
import { anyone } from "@/access/anyone";
import { authenticated } from "@/access/authenticated";

// Legacy media assets committed directly under public/media/ before Vercel Blob uploads.
const STATIC_PUBLIC_MEDIA_FILES = new Set([
  "AaD-RYHvJC6XEFg4pb5u3Q-AaD-RYHvnsPxteHUf9PZlA.jpg",
  "buffer-1794492828972-fstzi3.pdf",
  "buffer-1794492843757-99dwdi.pdf",
  "buffer-1794492860443-u3em85.jpeg",
  "buffer-1794492873241-l5a8e4.jpeg",
  "buffer-1794492887178-ur8r0c.jpeg",
  "buffer-1794492898077-zesky1.jpeg",
  "buffer-1794492920988-gnuzau.jpeg",
  "IMG_20240306_180503_775.webp",
  "VRAJ_Python_Developer.pdf",
]);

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
    afterRead: [
      ({ doc }) => {
        if (doc?.url && typeof doc.url === "string" && /^https?:\/\//i.test(doc.url)) {
          return doc;
        }
        if (
          doc?.filename &&
          (!process.env.BLOB_READ_WRITE_TOKEN || STATIC_PUBLIC_MEDIA_FILES.has(doc.filename))
        ) {
          doc.url = `/media/${doc.filename}`;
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
          "Required for non-decorative images for accessibility (WCAG AA).",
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
