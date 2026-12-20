import assert from "node:assert/strict";
import test, { describe } from "node:test";
import { HomepageSettings } from "../src/globals/HomepageSettings";
import { Profile } from "../src/globals/Profile";
import { SiteSettings } from "../src/globals/SiteSettings";
import { Projects } from "../src/collections/Projects";
import {
  getHomepageSettings,
  getProfile,
  getSiteSettings,
} from "../src/lib/cms";

describe("Portfolio & CMS Enhancement Integrity", () => {
  test("HomepageSettings exposes section manager, architecture layers, animation, and theme configs", () => {
    const fieldNames = HomepageSettings.fields
      .filter((f): f is typeof f & { name: string } => "name" in f)
      .map((f) => f.name);

    assert.ok(fieldNames.includes("heroEyebrow"));
    assert.ok(fieldNames.includes("heroAvailability"));
    assert.ok(fieldNames.includes("heroMetrics"));
    assert.ok(fieldNames.includes("sectionManager"));
    assert.ok(fieldNames.includes("architectureLayers"));
    assert.ok(fieldNames.includes("animationConfig"));
    assert.ok(fieldNames.includes("themeConfig"));
  });

  test("HomepageSettings themeConfig validates hex colors safely", () => {
    const themeGroup = HomepageSettings.fields.find(
      (f) => "name" in f && f.name === "themeConfig"
    );
    assert.ok(themeGroup && "fields" in themeGroup);

    const lightAccentField = themeGroup.fields.find(
      (f) => "name" in f && f.name === "lightAccent"
    );
    assert.ok(lightAccentField && "validate" in lightAccentField);
    const validateHex = lightAccentField.validate as (v: unknown) => true | string;

    assert.equal(validateHex("#1D4ED8"), true);
    assert.equal(validateHex("#FF6B00"), true);
    assert.equal(validateHex(""), true);
    assert.notEqual(validateHex("red; background: url(javascript:alert(1))"), true);
    assert.notEqual(validateHex("123456"), true);

    const bgStyleField = themeGroup.fields.find(
      (f) => "name" in f && f.name === "backgroundStyle"
    );
    assert.ok(bgStyleField && "options" in bgStyleField && Array.isArray(bgStyleField.options));
    const optionValues = bgStyleField.options.map((opt) =>
      typeof opt === "string" ? opt : opt.value
    );
    for (const requiredMode of [
      "aurora",
      "isometric",
      "contours",
      "circuit",
      "nodes",
      "dotmatrix",
      "minimal",
    ]) {
      assert.ok(optionValues.includes(requiredMode), `Missing backgroundStyle option: ${requiredMode}`);
    }
  });

  test("Profile, SiteSettings, and Projects schemas include enhanced fields", () => {
    const profileFields = Profile.fields
      .filter((f): f is typeof f & { name: string } => "name" in f)
      .map((f) => f.name);
    assert.ok(profileFields.includes("availability"));
    assert.ok(profileFields.includes("journey"));
    assert.ok(profileFields.includes("educationSummary"));

    const siteFields = SiteSettings.fields
      .filter((f): f is typeof f & { name: string } => "name" in f)
      .map((f) => f.name);
    assert.ok(siteFields.includes("focusAreas"));
    assert.ok(siteFields.includes("seoConfig"));

    const projectFields = Projects.fields
      .filter((f): f is typeof f & { name: string } => "name" in f)
      .map((f) => f.name);
    assert.ok(projectFields.includes("metrics"));
    assert.ok(projectFields.includes("architectureDiagram"));
  });

  test("CMS getters return complete safe defaults for new enhancement sections", async () => {
    const [homepage, profile, site] = await Promise.all([
      getHomepageSettings(),
      getProfile(),
      getSiteSettings(),
    ]);

    assert.ok(Array.isArray(homepage.heroMetrics) && homepage.heroMetrics.length >= 3);
    assert.ok(Array.isArray(homepage.sectionManager) && homepage.sectionManager.length >= 5);
    assert.ok(Array.isArray(homepage.architectureLayers) && homepage.architectureLayers.length === 5);
    assert.equal(homepage.animationConfig?.enabled, true);
    assert.ok(homepage.themeConfig?.darkAccent);
    assert.ok(homepage.themeConfig?.backgroundStyle);

    assert.ok(Array.isArray(profile.journey) && profile.journey.length >= 3);
    assert.ok(profile.availability?.noticePeriod);
    assert.ok(Array.isArray(site.focusAreas) && site.focusAreas.length > 0);
  });
});

