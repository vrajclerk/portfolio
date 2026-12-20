import type { GlobalConfig } from "payload";
import { anyone } from "@/access/anyone";
import { authenticated } from "@/access/authenticated";
import { revalidateHomepageAfterChange } from "@/utilities/revalidate";

const HEX_COLOR_REGEX = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

function validateOptionalHex(value: unknown): true | string {
  if (value === undefined || value === null || value === "") return true;
  if (typeof value === "string" && HEX_COLOR_REGEX.test(value.trim())) {
    return true;
  }
  return "Enter a valid hex color (e.g. #1D4ED8 or #FF6B00).";
}

export const HomepageSettings: GlobalConfig = {
  slug: "homepage-settings",
  access: {
    read: anyone,
    update: authenticated,
  },
  hooks: {
    afterChange: [revalidateHomepageAfterChange],
  },
  fields: [
    {
      name: "heroEyebrow",
      type: "text",
      label: "Hero Eyebrow / Role Tag",
      defaultValue: "Python & Backend Systems Engineer",
    },
    {
      name: "heroHeadline",
      type: "text",
      label: "Hero Headline",
      defaultValue: "Python & Backend Systems Engineer",
    },
    {
      name: "heroSubheadline",
      type: "textarea",
      label: "Hero Subheadline",
    },
    {
      name: "heroAvailability",
      type: "group",
      label: "Hero Availability Indicator",
      fields: [
        {
          name: "showBadge",
          type: "checkbox",
          label: "Show Availability Badge",
          defaultValue: true,
        },
        {
          name: "label",
          type: "text",
          label: "Availability Label",
          defaultValue: "Production Backend & Cloud Systems",
        },
        {
          name: "statusTone",
          type: "select",
          label: "Status Indicator Tone",
          defaultValue: "emerald",
          options: [
            { label: "Active (Emerald)", value: "emerald" },
            { label: "Accent", value: "accent" },
            { label: "Focused (Amber)", value: "amber" },
          ],
        },
      ],
    },
    {
      name: "heroMetrics",
      type: "array",
      label: "Engineering Metrics",
      labels: {
        singular: "Metric",
        plural: "Metrics",
      },
      admin: {
        description: "Verified engineering metrics displayed in the Hero and Metrics strip.",
      },
      fields: [
        {
          name: "value",
          type: "text",
          required: true,
          label: "Metric Value (e.g. 800+, < 100ms)",
        },
        {
          name: "label",
          type: "text",
          required: true,
          label: "Metric Label",
        },
        {
          name: "detail",
          type: "text",
          label: "Contextual Description",
        },
        {
          name: "isAccent",
          type: "checkbox",
          label: "Highlight with Accent Color",
          defaultValue: false,
        },
      ],
    },
    {
      name: "featuredProjects",
      type: "relationship",
      relationTo: "projects",
      hasMany: true,
      maxRows: 6,
      label: "Featured Projects",
      admin: {
        description: "Select up to 6 projects to spotlight on the homepage.",
      },
    },
    {
      name: "featuredPosts",
      type: "relationship",
      relationTo: "posts",
      hasMany: true,
      maxRows: 6,
      label: "Featured Posts",
      admin: {
        description: "Select up to 6 articles to spotlight on the homepage.",
      },
    },
    {
      name: "sectionsVisibility",
      type: "group",
      label: "Section Visibility",
      fields: [
        {
          name: "showMetrics",
          type: "checkbox",
          label: "Show Engineering Metrics Section",
          defaultValue: true,
        },
        {
          name: "showProjects",
          type: "checkbox",
          label: "Show Projects Section",
          defaultValue: true,
        },
        {
          name: "showArchitecture",
          type: "checkbox",
          label: "Show Interactive Architecture Section",
          defaultValue: true,
        },
        {
          name: "showJourney",
          type: "checkbox",
          label: "Show Professional Journey Section",
          defaultValue: true,
        },
        {
          name: "showPosts",
          type: "checkbox",
          label: "Show Writing / Posts Section",
          defaultValue: true,
        },
        {
          name: "showSkills",
          type: "checkbox",
          label: "Show Skills Section",
          defaultValue: true,
        },
        {
          name: "showContact",
          type: "checkbox",
          label: "Show Contact Section",
          defaultValue: true,
        },
      ],
    },
    {
      name: "sectionManager",
      type: "array",
      label: "Section Manager (Order, Visibility & Copy)",
      labels: {
        singular: "Section Configuration",
        plural: "Section Configurations",
      },
      admin: {
        description: "Reorder homepage sections, toggle visibility, and customize headings/descriptions without code changes.",
      },
      fields: [
        {
          name: "sectionKey",
          type: "select",
          required: true,
          label: "Section Identifier",
          options: [
            { label: "Engineering Metrics", value: "metrics" },
            { label: "Featured Projects", value: "projects" },
            { label: "Interactive Engineering Architecture", value: "architecture" },
            { label: "Technical Skills & Ecosystem", value: "skills" },
            { label: "Professional Journey", value: "journey" },
            { label: "Technical Writing", value: "posts" },
            { label: "Contact CTA", value: "contact" },
          ],
        },
        {
          name: "enabled",
          type: "checkbox",
          label: "Enabled",
          defaultValue: true,
        },
        {
          name: "displayOrder",
          type: "number",
          label: "Order",
          defaultValue: 1,
        },
        {
          name: "eyebrow",
          type: "text",
          label: "Section Eyebrow",
        },
        {
          name: "heading",
          type: "text",
          label: "Section Heading",
        },
        {
          name: "description",
          type: "textarea",
          label: "Section Description",
        },
      ],
    },
    {
      name: "architectureLayers",
      type: "array",
      label: "Interactive Engineering Architecture Layers",
      labels: {
        singular: "Architecture Layer",
        plural: "Architecture Layers",
      },
      admin: {
        description: "Interactive stack layers showing technologies, production usage, and related projects.",
      },
      fields: [
        {
          name: "layerKey",
          type: "text",
          required: true,
          label: "Layer Key (e.g. backend, database, cloud)",
        },
        {
          name: "title",
          type: "text",
          required: true,
          label: "Layer Title",
        },
        {
          name: "subtitle",
          type: "text",
          label: "Layer Subtitle / Role",
        },
        {
          name: "purpose",
          type: "textarea",
          required: true,
          label: "What I Use This Layer For",
        },
        {
          name: "productionUsage",
          type: "textarea",
          label: "Practical Engineering Experience",
        },
        {
          name: "technologies",
          type: "text",
          required: true,
          label: "Technologies (comma-separated)",
        },
        {
          name: "relatedProjectSlugs",
          type: "text",
          label: "Related Project Slugs (comma-separated)",
        },
      ],
    },
    {
      name: "animationConfig",
      type: "group",
      label: "Animation & Motion Configuration",
      admin: {
        description: "Centralized controls for portfolio transitions, scroll reveals, and ambient effects.",
      },
      fields: [
        {
          name: "enabled",
          type: "checkbox",
          label: "Enable Animations Globally",
          defaultValue: true,
        },
        {
          name: "intensity",
          type: "select",
          label: "Animation Intensity",
          defaultValue: "balanced",
          options: [
            { label: "Subtle", value: "subtle" },
            { label: "Balanced", value: "balanced" },
            { label: "Expressive", value: "expressive" },
          ],
        },
        {
          name: "speed",
          type: "select",
          label: "Transition Speed",
          defaultValue: "normal",
          options: [
            { label: "Fast", value: "fast" },
            { label: "Normal", value: "normal" },
            { label: "Slow", value: "slow" },
          ],
        },
        {
          name: "enableScrollReveals",
          type: "checkbox",
          label: "Enable Scroll-Triggered Reveals",
          defaultValue: true,
        },
        {
          name: "enableHoverEffects",
          type: "checkbox",
          label: "Enable Interactive Hover Effects",
          defaultValue: true,
        },
        {
          name: "enableBackgroundTopology",
          type: "checkbox",
          label: "Enable Hero Topology Background",
          defaultValue: true,
        },
        {
          name: "enableCustomCursor",
          type: "checkbox",
          label: "Enable Desktop Crosshair Cursor",
          defaultValue: true,
        },
      ],
    },
    {
      name: "themeConfig",
      type: "group",
      label: "Theme & Visual Configuration",
      admin: {
        description: "Centralized theme tokens and surface styling overrides.",
      },
      fields: [
        {
          name: "defaultMode",
          type: "select",
          label: "Default Theme Mode",
          defaultValue: "dark",
          options: [
            { label: "Dark (Matte Carbon)", value: "dark" },
            { label: "Light (Nordic Ice)", value: "light" },
          ],
        },
        {
          name: "backgroundStyle",
          type: "select",
          label: "Background Atmosphere Style",
          defaultValue: "aurora",
          admin: {
            description:
              "Select which interactive background experience to render site-wide (Concepts 2, 3, 4, 6, 7, 9).",
          },
          options: [
            {
              label: "Concept 3 — Atmospheric Edge & Glass Horizon",
              value: "aurora",
            },
            {
              label: "Concept 6 — Axonometric Glass Slabs (3D Planes)",
              value: "isometric",
            },
            {
              label: "Concept 7 — Latency Topographic Contours",
              value: "contours",
            },
            {
              label: "Concept 4 — Data-Flow Circuit Bus (SVG Rails)",
              value: "circuit",
            },
            {
              label: "Concept 2 — Connected Topology Mesh (Nodes)",
              value: "nodes",
            },
            {
              label: "Concept 9 — Precision Dot-Matrix Pinboard",
              value: "dotmatrix",
            },
            {
              label: "Minimal Solid (Flat Background)",
              value: "minimal",
            },
          ],
        },
        {
          name: "lightAccent",
          type: "text",
          label: "Light Mode Accent Hex",
          defaultValue: "#1D4ED8",
          validate: validateOptionalHex,
        },
        {
          name: "darkAccent",
          type: "text",
          label: "Dark Mode Accent Hex",
          defaultValue: "#FF6B00",
          validate: validateOptionalHex,
        },
        {
          name: "surfaceStyle",
          type: "select",
          label: "Surface Style",
          defaultValue: "glass",
          options: [
            { label: "Translucent Glass", value: "glass" },
            { label: "Crisp Solid Plates", value: "crisp" },
          ],
        },
        {
          name: "fontPreset",
          type: "select",
          label: "Typography Preset",
          defaultValue: "geist-fraunces",
          options: [
            { label: "Editorial (Geist + Fraunces)", value: "geist-fraunces" },
            { label: "Technical (Geist + Mono)", value: "technical-mono" },
          ],
        },
      ],
    },
  ],
};
