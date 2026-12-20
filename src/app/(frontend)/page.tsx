import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState } from "@/components/EmptyState";
import { HeroSection } from "@/components/HeroSection";
import { EngineeringMetricsSection } from "@/components/EngineeringMetricsSection";
import { PostCard } from "@/components/PostCard";
import { HomepageProjectsGrid } from "@/components/HomepageProjectsGrid";
import { InteractiveArchitectureSection } from "@/components/InteractiveArchitectureSection";
import { SkillsInteractiveGrid } from "@/components/SkillsInteractiveGrid";
import { ProfessionalJourneySection, type JourneyEntryItem } from "@/components/ProfessionalJourneySection";
import { CtaSection } from "@/components/CtaSection";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import {
  getHomepageSettings,
  getProfile,
  getPublishedPosts,
  getPublishedProjects,
  getSiteSettings,
} from "@/lib/cms";
import type { Post, Project } from "@/payload-types";
import {
  generatePersonSchema,
  generateWebsiteSchema,
} from "@/utilities/structuredData";
import { getLiveSiteUrl } from "@/utilities/siteUrl";

// Incremental Static Regeneration (1 hour TTL, invalidated on CMS change)
export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const [siteSettings, profile] = await Promise.all([
    getSiteSettings(),
    getProfile(),
  ]);

  const siteName = siteSettings.siteName || "Vraj Clerk | Developer Portfolio";
  const description =
    profile.headline ||
    siteSettings.defaultDescription ||
    "Full-stack software engineer portfolio focused on backend reliability, TypeScript architectures, and evidence-based engineering.";

  return {
    title: "Home",
    description,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title: siteName,
      description,
      url: "/",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: siteName,
      description,
    },
  };
}

export default async function HomePage() {
  const [homepageSettings, profile, siteSettings, allPublishedProjects, allPublishedPosts] =
    await Promise.all([
      getHomepageSettings(),
      getProfile(),
      getSiteSettings(),
      getPublishedProjects(),
      getPublishedPosts(),
    ]);

  const websiteSchema = generateWebsiteSchema({
    siteName: siteSettings.siteName || "Vraj Clerk",
    siteUrl: getLiveSiteUrl(siteSettings.siteUrl),
    description: siteSettings.defaultDescription,
  });

  const personSchema = generatePersonSchema({
    profile,
    siteSettings,
  });

  // Featured projects from HomepageSettings relationship or top published projects
  const featuredProjects: Project[] = Array.isArray(
    homepageSettings.featuredProjects
  )
    ? (homepageSettings.featuredProjects.filter(
        (p): p is Project =>
          typeof p === "object" && p !== null && p._status === "published"
      ) as Project[])
    : allPublishedProjects;

  const displayProjects =
    featuredProjects.length > 0
      ? featuredProjects.slice(0, 6)
      : allPublishedProjects.slice(0, 6);

  // Featured posts from HomepageSettings relationship or latest published posts
  const featuredPosts: Post[] = Array.isArray(homepageSettings.featuredPosts)
    ? (homepageSettings.featuredPosts.filter(
        (p): p is Post =>
          typeof p === "object" && p !== null && p._status === "published"
      ) as Post[])
    : allPublishedPosts;

  const displayPosts =
    featuredPosts.length > 0
      ? featuredPosts.slice(0, 2)
      : allPublishedPosts.slice(0, 2);

  const heroEyebrow =
    homepageSettings.heroEyebrow ||
    "Python & Backend Systems Engineer";

  const heroHeadline =
    homepageSettings.heroHeadline ||
    profile.headline ||
    "Python & Backend Systems Engineer";

  const heroSubheadline =
    homepageSettings.heroSubheadline ||
    "Building resilient backend services, reusable Python packages, and cloud-native architectures with FastAPI, PostgreSQL, AWS, and OpenSearch.";

  const animEnabled = homepageSettings.animationConfig?.enabled !== false;
  const enableTopology =
    animEnabled && homepageSettings.animationConfig?.enableBackgroundTopology !== false;

  const avatarUrl =
    profile.profileImage &&
    typeof profile.profileImage === "object" &&
    "url" in profile.profileImage &&
    profile.profileImage.url
      ? (profile.profileImage.url as string)
      : "/media/IMG_20240306_180503_775.webp";

  const journeyEntries: JourneyEntryItem[] =
    Array.isArray(profile.journey) && profile.journey.length > 0
      ? profile.journey
      : (profile.experience || []).map((exp, idx) => ({
          id: exp.id || `exp-${idx}`,
          entryType: "work" as const,
          title: exp.role,
          organization: exp.organization,
          startDate: exp.startDate,
          endDate: exp.endDate,
          current: exp.current,
          summary: exp.summary,
          displayOrder: idx + 1,
        }));

  // Section Manager ordering & visibility
  type SectionKey = "metrics" | "projects" | "architecture" | "skills" | "journey" | "posts" | "contact";
  const visibilityMap: Record<SectionKey, boolean> = {
    metrics: homepageSettings.sectionsVisibility?.showMetrics !== false,
    projects: homepageSettings.sectionsVisibility?.showProjects !== false,
    architecture: homepageSettings.sectionsVisibility?.showArchitecture !== false,
    skills: homepageSettings.sectionsVisibility?.showSkills !== false,
    journey: homepageSettings.sectionsVisibility?.showJourney !== false,
    posts: homepageSettings.sectionsVisibility?.showPosts !== false,
    contact: homepageSettings.sectionsVisibility?.showContact !== false,
  };

  const defaultSections: Array<{
    sectionKey: SectionKey;
    enabled: boolean;
    displayOrder: number;
    eyebrow?: string | null;
    heading?: string | null;
    description?: string | null;
  }> = [
    { sectionKey: "metrics", enabled: true, displayOrder: 1 },
    { sectionKey: "projects", enabled: true, displayOrder: 2 },
    { sectionKey: "architecture", enabled: true, displayOrder: 3 },
    { sectionKey: "skills", enabled: true, displayOrder: 4 },
    { sectionKey: "journey", enabled: true, displayOrder: 5 },
    { sectionKey: "posts", enabled: true, displayOrder: 6 },
    { sectionKey: "contact", enabled: true, displayOrder: 7 },
  ];

  const configuredSections =
    Array.isArray(homepageSettings.sectionManager) && homepageSettings.sectionManager.length > 0
      ? homepageSettings.sectionManager.map((s, idx) => ({
          sectionKey: s.sectionKey,
          enabled: s.enabled !== false,
          displayOrder: s.displayOrder ?? idx + 1,
          eyebrow: s.eyebrow,
          heading: s.heading,
          description: s.description,
        }))
      : defaultSections;

  const orderedSections = [...configuredSections]
    .filter((s) => s.enabled && visibilityMap[s.sectionKey])
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const publicEmail = siteSettings.publicEmail || "vrajclerk04@gmail.com";
  const ctaSocials = (siteSettings.socialLinks || []).map((l) => ({
    label: l.label,
    url: l.url,
  }));

  return (
    <div className="flex flex-col gap-16 sm:gap-20 py-10 md:py-16">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* Hero Section (Server Component - Immediate Zero-Hydration Paint) */}
      <HeroSection
        eyebrow={heroEyebrow}
        headline={heroHeadline}
        subheadline={heroSubheadline}
        avatarUrl={avatarUrl}
        email={publicEmail}
        metrics={homepageSettings.heroMetrics}
        availability={homepageSettings.heroAvailability}
        enableTopology={enableTopology}
        enableAnimations={animEnabled}
      />

      {/* CMS-Ordered Dynamic Portfolio Sections */}
      {orderedSections.map((section) => {
        switch (section.sectionKey) {
          case "metrics":
            return (
              <EngineeringMetricsSection
                key="metrics"
                metrics={homepageSettings.heroMetrics || []}
                eyebrow={section.eyebrow}
                heading={section.heading}
                description={section.description}
                animateCounters={animEnabled}
              />
            );

          case "projects":
            return (
              <section
                key="projects"
                id="projects"
                className="mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 [content-visibility:auto] [contain-intrinsic-size:auto_500px]"
              >
                <RevealOnScroll variant="header">
                  <div className="relative flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-8 border-b border-border pb-4">
                    <div className="header-reveal-beam" />
                    <div>
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-accent">
                        {section.eyebrow || "Case Studies"}
                      </span>
                      <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
                        {section.heading || "Featured Engineering Projects"}
                      </h2>
                      {section.description && (
                        <p className="mt-1 text-xs sm:text-sm text-muted-foreground max-w-2xl">
                          {section.description}
                        </p>
                      )}
                    </div>
                    <Link
                      href="/projects"
                      className="text-sm font-medium text-accent hover:underline flex items-center gap-1 shrink-0"
                    >
                      All projects ({allPublishedProjects.length}) →
                    </Link>
                  </div>
                </RevealOnScroll>

                {displayProjects.length > 0 ? (
                  <HomepageProjectsGrid
                    projects={displayProjects}
                    totalPublishedCount={allPublishedProjects.length}
                  />
                ) : (
                  <EmptyState
                    title="No published projects yet"
                    description="Projects added and published in Payload CMS will appear here."
                  />
                )}
              </section>
            );

          case "architecture":
            return (
              <InteractiveArchitectureSection
                key="architecture"
                layers={homepageSettings.architectureLayers || []}
                projects={allPublishedProjects}
                eyebrow={section.eyebrow}
                heading={section.heading}
                description={section.description}
                enableAnimations={animEnabled}
              />
            );

          case "skills":
            if (!Array.isArray(profile.skills) || profile.skills.length === 0) return null;
            return (
              <section
                key="skills"
                id="skills"
                className="mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 [content-visibility:auto] [contain-intrinsic-size:auto_400px]"
              >
                <RevealOnScroll variant="header">
                  <div className="relative mb-8 border-b border-border pb-4">
                    <div className="header-reveal-beam" />
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-accent">
                      {section.eyebrow || "Core Capabilities"}
                    </span>
                    <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
                      {section.heading || "Practical Technologies & Tooling"}
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {section.description ||
                        "Categorized by real-world usage, architectural specialization, and production experience."}
                    </p>
                  </div>
                </RevealOnScroll>

                <SkillsInteractiveGrid skills={profile.skills} />
              </section>
            );

          case "journey":
            return (
              <ProfessionalJourneySection
                key="journey"
                entries={journeyEntries}
                eyebrow={section.eyebrow}
                heading={section.heading}
                description={section.description}
              />
            );

          case "posts":
            return (
              <section
                key="posts"
                id="writing"
                className="mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 [content-visibility:auto] [contain-intrinsic-size:auto_450px]"
              >
                <RevealOnScroll variant="header">
                  <div className="relative flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-8 border-b border-border pb-4">
                    <div className="header-reveal-beam" />
                    <div>
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-accent">
                        {section.eyebrow || "Technical Articles"}
                      </span>
                      <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
                        {section.heading || "Recent Engineering Writing"}
                      </h2>
                      {section.description && (
                        <p className="mt-1 text-xs sm:text-sm text-muted-foreground max-w-2xl">
                          {section.description}
                        </p>
                      )}
                    </div>
                    <Link
                      href="/blog"
                      className="text-sm font-medium text-accent hover:underline flex items-center gap-1 shrink-0"
                    >
                      All articles ({allPublishedPosts.length}) →
                    </Link>
                  </div>
                </RevealOnScroll>

                {displayPosts.length > 0 ? (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 items-stretch">
                    {displayPosts.map((post, idx) => (
                      <RevealOnScroll key={post.id} staggerIndex={idx} variant="spatial-3d" className="h-full">
                        <PostCard post={post} index={idx} />
                      </RevealOnScroll>
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    title="No published articles yet"
                    description="Technical articles published in Payload CMS will appear here."
                  />
                )}
              </section>
            );

          case "contact":
            return (
              <div key="contact" className="[content-visibility:auto] [contain-intrinsic-size:1px_400px]">
                <RevealOnScroll variant="header">
                  <CtaSection
                    email={publicEmail}
                    eyebrow={section.eyebrow || undefined}
                    subheadline={section.description || undefined}
                    statusLabel={profile.availability?.statusLabel || undefined}
                    noticePeriod={profile.availability?.noticePeriod || undefined}
                    baseLocation={profile.availability?.baseLocation || undefined}
                    socialLinks={ctaSocials}
                  />
                </RevealOnScroll>
              </div>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
