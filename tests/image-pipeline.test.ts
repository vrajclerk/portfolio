import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { Media } from "../src/collections/Media";

describe("Image Infrastructure, Quality & Storage Pipeline", () => {
  describe("Media Collection Alt Text Auto-Derivation & Accessibility", () => {
    const altField = Media.fields.find(
      (f): f is typeof f & { hooks?: { beforeValidate?: Array<(args: any) => any> }; validate?: (v: any, args: any) => any } =>
        "name" in f && f.name === "alt"
    );

    it("alt field has beforeValidate hook and validator defined", () => {
      assert.ok(altField, "alt field must exist in Media fields");
      assert.ok(altField.hooks?.beforeValidate, "alt field must have beforeValidate hook");
      assert.strictEqual(typeof altField.validate, "function", "alt field must have validate function");
    });

    it("auto-derives human-readable alt text from filename when alt is blank", () => {
      const beforeValidate = altField?.hooks?.beforeValidate?.[0];
      assert.ok(beforeValidate);

      const derived = beforeValidate({
        value: "",
        siblingData: { filename: "distributed-system-architecture.png", decorative: false },
        data: {},
      });

      assert.strictEqual(derived, "Distributed System Architecture");
    });

    it("preserves explicitly provided user alt text", () => {
      const beforeValidate = altField?.hooks?.beforeValidate?.[0];
      assert.ok(beforeValidate);

      const preserved = beforeValidate({
        value: "Custom explicit accessibility description",
        siblingData: { filename: "diagram.png", decorative: false },
        data: {},
      });

      assert.strictEqual(preserved, "Custom explicit accessibility description");
    });

    it("allows blank alt text when image is marked decorative", () => {
      const beforeValidate = altField?.hooks?.beforeValidate?.[0];
      assert.ok(beforeValidate);

      const decorativeAlt = beforeValidate({
        value: "",
        siblingData: { filename: "bg-pattern.svg", decorative: true },
        data: {},
      });

      assert.strictEqual(decorativeAlt, "");

      const validationResult = altField?.validate?.("", {
        siblingData: { decorative: true },
      });
      assert.strictEqual(validationResult, true);
    });

    it("rejects blank alt text only when non-decorative and no filename exists", () => {
      const validationResult = altField?.validate?.("", {
        siblingData: { decorative: false },
      });
      assert.strictEqual(typeof validationResult, "string");
      assert.match(validationResult as string, /Alt text is required/i);
    });
  });

  describe("Media URL Hook & Storage URL Preservation", () => {
    const afterReadHook = Media.hooks?.afterRead?.[0];

    it("preserves fully-qualified Cloudflare R2 / S3 URLs", () => {
      assert.ok(afterReadHook);

      const r2Doc = {
        filename: "cloud-benchmark-diagram.webp",
        url: "https://pub-a1b2c3.r2.dev/cloud-benchmark-diagram.webp",
      };

      const result = afterReadHook({ doc: { ...r2Doc } } as any);
      assert.strictEqual(result.url, "https://pub-a1b2c3.r2.dev/cloud-benchmark-diagram.webp");
    });

    it("preserves custom CDN domain URLs", () => {
      assert.ok(afterReadHook);

      const customDomainDoc = {
        filename: "hero-showcase.png",
        url: "https://media.vrajclerk.com/hero-showcase.png",
      };

      const result = afterReadHook({ doc: { ...customDomainDoc } } as any);
      assert.strictEqual(result.url, "https://media.vrajclerk.com/hero-showcase.png");
    });

    it("formats relative local filenames to /media/${filename}", () => {
      assert.ok(afterReadHook);

      const localDoc = {
        filename: "local-diagram.png",
        url: undefined,
      };

      const result = afterReadHook({ doc: { ...localDoc } } as any);
      assert.strictEqual(result.url, "/media/local-diagram.png");
    });

    it("formats public URL using R2_PUBLIC_URL when configured", () => {
      assert.ok(afterReadHook);

      const prevEnv = process.env.R2_PUBLIC_URL;
      try {
        process.env.R2_PUBLIC_URL = "https://media.vrajclerk.com";

        const docWithR2 = {
          filename: "system-design-v3.webp",
          url: "https://account123.r2.cloudflarestorage.com/portfolio-media/system-design-v3.webp",
          sizes: {
            thumbnail: { filename: "system-design-v3-thumbnail.webp" },
            desktop: { filename: "system-design-v3-desktop.webp" },
          },
        };

        const result = afterReadHook({ doc: { ...docWithR2 } } as any);
        assert.strictEqual(result.url, "https://media.vrajclerk.com/system-design-v3.webp");
        assert.strictEqual(result.sizes.thumbnail.url, "https://media.vrajclerk.com/system-design-v3-thumbnail.webp");
        assert.strictEqual(result.sizes.desktop.url, "https://media.vrajclerk.com/system-design-v3-desktop.webp");
      } finally {
        process.env.R2_PUBLIC_URL = prevEnv;
      }
    });

    it("beforeChange hook sets data.url using R2_PUBLIC_URL", () => {
      const beforeChangeHook = Media.hooks?.beforeChange?.[0];
      assert.ok(beforeChangeHook);

      const prevEnv = process.env.R2_PUBLIC_URL;
      try {
        process.env.R2_PUBLIC_URL = "https://media.vrajclerk.com";

        const data = {
          filename: "upload-test.png",
        };

        const result = beforeChangeHook({ data: { ...data } } as any);
        assert.strictEqual(result.url, "https://media.vrajclerk.com/upload-test.png");
      } finally {
        process.env.R2_PUBLIC_URL = prevEnv;
      }
    });

    it("supports card-free Supabase Storage S3 public URL mapping", () => {
      const afterReadHook = Media.hooks?.afterRead?.[0];
      assert.ok(afterReadHook);

      const prevS3 = process.env.S3_PUBLIC_URL;
      const prevR2 = process.env.R2_PUBLIC_URL;
      try {
        delete process.env.R2_PUBLIC_URL;
        process.env.S3_PUBLIC_URL = "https://abcdefghijk.supabase.co/storage/v1/object/public/portfolio-media";

        const docWithSupabase = {
          filename: "supabase-architecture.webp",
          sizes: {
            card: { filename: "supabase-architecture-card.webp" },
          },
        };

        const result = afterReadHook({ doc: { ...docWithSupabase } } as any);
        assert.strictEqual(
          result.url,
          "https://abcdefghijk.supabase.co/storage/v1/object/public/portfolio-media/supabase-architecture.webp"
        );
        assert.strictEqual(
          result.sizes.card.url,
          "https://abcdefghijk.supabase.co/storage/v1/object/public/portfolio-media/supabase-architecture-card.webp"
        );
      } finally {
        process.env.S3_PUBLIC_URL = prevS3;
        process.env.R2_PUBLIC_URL = prevR2;
      }
    });
  });

  describe("Responsive Derivative Profiles (Sharp Image Sizes)", () => {
    it("defines optimized thumbnail, card, tablet, and desktop derivative sizes", () => {
      const uploadConfig = Media.upload as {
        imageSizes?: Array<{
          name: string;
          width?: number;
          height?: number;
          formatOptions?: { format: string; options?: { quality: number } };
        }>;
      };

      assert.ok(uploadConfig?.imageSizes, "imageSizes must be defined");
      const sizes = uploadConfig.imageSizes;

      const thumb = sizes.find((s) => s.name === "thumbnail");
      assert.ok(thumb, "thumbnail size must exist");
      assert.strictEqual(thumb.width, 400);
      assert.strictEqual(thumb.height, 300);
      assert.strictEqual(thumb.formatOptions?.format, "webp");

      const card = sizes.find((s) => s.name === "card");
      assert.ok(card, "card size must exist");
      assert.strictEqual(card.width, 768);
      assert.strictEqual(card.height, 432);

      const tablet = sizes.find((s) => s.name === "tablet");
      assert.ok(tablet, "tablet size must exist");
      assert.strictEqual(tablet.width, 1024);

      const desktop = sizes.find((s) => s.name === "desktop");
      assert.ok(desktop, "desktop size must exist");
      assert.strictEqual(desktop.width, 1600);
      assert.strictEqual(desktop.formatOptions?.options?.quality, 90);
    });
  });

  describe("Aspect Ratio Classification for Adaptive Presentation", () => {
    function classifyAspectRatio(width: number, height: number) {
      const ratio = width / height;
      const isPortrait = ratio < 0.95;
      const isSquare = ratio >= 0.95 && ratio <= 1.05;
      const isLandscape = !isPortrait && !isSquare;
      return { ratio, isPortrait, isSquare, isLandscape };
    }

    it("correctly identifies portrait screenshots and tall diagrams (zero cropping required)", () => {
      const portraitMobile = classifyAspectRatio(1080, 1920); // 9:16
      assert.strictEqual(portraitMobile.isPortrait, true);
      assert.strictEqual(portraitMobile.isLandscape, false);

      const portraitDocument = classifyAspectRatio(600, 800); // 3:4
      assert.strictEqual(portraitDocument.isPortrait, true);
    });

    it("correctly identifies square infographics and icons", () => {
      const square = classifyAspectRatio(1000, 1000); // 1:1
      assert.strictEqual(square.isSquare, true);
      assert.strictEqual(square.isPortrait, false);
      assert.strictEqual(square.isLandscape, false);
    });

    it("correctly identifies landscape hero graphics and wide architecture charts", () => {
      const landscape16x9 = classifyAspectRatio(1920, 1080); // 16:9
      assert.strictEqual(landscape16x9.isLandscape, true);
      assert.strictEqual(landscape16x9.isPortrait, false);

      const wideBanner = classifyAspectRatio(2400, 1000); // 2.4:1
      assert.strictEqual(wideBanner.isLandscape, true);
    });
  });
});

