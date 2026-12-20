import type { GlobalConfig } from "payload";
import { anyone } from "@/access/anyone";
import { authenticated } from "@/access/authenticated";
import { revalidateProfileAfterChange } from "@/utilities/revalidate";

export const Profile: GlobalConfig = {
  slug: "profile",
  access: {
    read: anyone,
    update: authenticated,
  },
  hooks: {
    afterChange: [revalidateProfileAfterChange],
  },
  fields: [
    {
      name: "headline",
      type: "text",
      label: "Professional Headline",
      admin: {
        description: "One-line professional summary (e.g. Full-Stack Engineer specializing in TypeScript and Distributed Systems).",
      },
    },
    {
      name: "shortBio",
      type: "richText",
      label: "Short Biography",
      admin: {
        description: "Factual biography for the About section and homepage.",
      },
    },
    {
      name: "profileImage",
      type: "upload",
      relationTo: "media",
      label: "Profile Photo",
    },
    {
      name: "resumeFile",
      type: "upload",
      relationTo: "media",
      label: "Resume / CV PDF",
    },
    {
      name: "availability",
      type: "group",
      label: "Availability & Location Telemetry",
      fields: [
        {
          name: "statusLabel",
          type: "text",
          label: "Current Professional Status",
          defaultValue: "Active Software Developer",
        },
        {
          name: "noticePeriod",
          type: "text",
          label: "Notice Period",
          defaultValue: "2 Months",
        },
        {
          name: "workMode",
          type: "text",
          label: "Work Mode",
          defaultValue: "Remote / Hybrid / Relocation",
        },
        {
          name: "baseLocation",
          type: "text",
          label: "Base Location",
          defaultValue: "Ahmedabad / Surat, Gujarat, India",
        },
        {
          name: "responseSla",
          type: "text",
          label: "Response SLA",
          defaultValue: "< 24h (Business Days)",
        },
      ],
    },
    {
      name: "journey",
      type: "array",
      label: "Professional Journey & Timeline",
      labels: {
        singular: "Journey Entry",
        plural: "Journey Entries",
      },
      admin: {
        description: "Work experience, education, key projects, and milestones shown in the interactive timeline.",
      },
      fields: [
        {
          name: "entryType",
          type: "select",
          required: true,
          defaultValue: "work",
          label: "Entry Category",
          options: [
            { label: "Professional Experience", value: "work" },
            { label: "Education", value: "education" },
            { label: "Key Project", value: "project" },
            { label: "Career Milestone", value: "milestone" },
          ],
        },
        {
          name: "title",
          type: "text",
          required: true,
          label: "Role / Degree / Milestone Title",
        },
        {
          name: "organization",
          type: "text",
          required: true,
          label: "Organization / Institution",
        },
        {
          name: "location",
          type: "text",
          label: "Location",
        },
        {
          name: "period",
          type: "text",
          label: "Display Period (e.g. Dec 2024 – Present)",
        },
        {
          name: "startDate",
          type: "date",
          label: "Start Date",
          admin: {
            date: {
              pickerAppearance: "monthOnly",
            },
          },
        },
        {
          name: "endDate",
          type: "date",
          label: "End Date",
          admin: {
            date: {
              pickerAppearance: "monthOnly",
            },
          },
        },
        {
          name: "current",
          type: "checkbox",
          label: "Current / Active",
          defaultValue: false,
        },
        {
          name: "summary",
          type: "textarea",
          label: "Summary",
        },
        {
          name: "highlights",
          type: "textarea",
          label: "Expandable Key Highlights (one bullet per line)",
        },
        {
          name: "technologies",
          type: "text",
          label: "Technologies / Focus Tags (comma-separated)",
        },
        {
          name: "displayOrder",
          type: "number",
          label: "Display Order",
          defaultValue: 1,
        },
      ],
    },
    {
      name: "educationSummary",
      type: "group",
      label: "Education Summary (Resume)",
      fields: [
        {
          name: "degree",
          type: "text",
          label: "Degree / Program",
          defaultValue: "Bachelor of Engineering / Computer Science",
        },
        {
          name: "status",
          type: "text",
          label: "Status / Period",
          defaultValue: "Verified Degree",
        },
        {
          name: "coursework",
          type: "textarea",
          label: "Relevant Coursework & Focus",
          defaultValue: "Core coursework in Data Structures, Algorithms, Database Management Systems, and Computer Networks.",
        },
      ],
    },
    {
      name: "experience",
      type: "array",
      label: "Work Experience",
      labels: {
        singular: "Experience Entry",
        plural: "Experience Entries",
      },
      fields: [
        {
          name: "organization",
          type: "text",
          required: true,
          label: "Organization / Company",
        },
        {
          name: "role",
          type: "text",
          required: true,
          label: "Role / Title",
        },
        {
          name: "startDate",
          type: "date",
          required: true,
          label: "Start Date",
          admin: {
            date: {
              pickerAppearance: "monthOnly",
            },
          },
        },
        {
          name: "endDate",
          type: "date",
          label: "End Date",
          admin: {
            date: {
              pickerAppearance: "monthOnly",
            },
          },
        },
        {
          name: "current",
          type: "checkbox",
          label: "Current Role",
          defaultValue: false,
        },
        {
          name: "summary",
          type: "textarea",
          label: "Summary / Responsibilities",
        },
      ],
    },
    {
      name: "skills",
      type: "array",
      label: "Skills by Category",
      labels: {
        singular: "Skill Category",
        plural: "Skill Categories",
      },
      fields: [
        {
          name: "category",
          type: "text",
          required: true,
          label: "Category Name (e.g. Languages, Frameworks, Infrastructure)",
        },
        {
          name: "items",
          type: "array",
          required: true,
          label: "Skills in this Category",
          fields: [
            {
              name: "name",
              type: "text",
              required: true,
              label: "Skill Name",
            },
            {
              name: "context",
              type: "text",
              label: "Practical Context / Usage",
              admin: {
                description:
                  "Practical experience context (e.g. 'Production Next.js systems', 'Neon serverless Postgres').",
              },
            },
          ],
        },
      ],
    },
    {
      name: "socialLinks",
      type: "array",
      label: "Professional & Social Links",
      fields: [
        {
          name: "platform",
          type: "text",
          required: true,
          label: "Platform",
        },
        {
          name: "url",
          type: "text",
          required: true,
          label: "URL",
        },
      ],
    },
  ],
};
