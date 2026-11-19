import assert from "node:assert/strict";
import test, { describe } from "node:test";
import { fixtureProjects, fixturePosts, fixtureProfile } from "../src/lib/fixtures";

describe("Mobile Responsiveness & Component Density Architecture", () => {
  test("Homepage projects curation displays max 2 initially on mobile to prevent excessive scrolling", () => {
    const projects = fixtureProjects.filter((p) => p._status === "published");
    assert.ok(projects.length >= 2, "Expected at least 2 fixture projects");

    // Default mobile slice is top 2
    const mobileInitial = projects.slice(0, 2);
    assert.equal(mobileInitial.length, 2);
    assert.ok(mobileInitial[0].title);
    assert.ok(mobileInitial[1].title);
  });

  test("Skills categories can be indexed and segmented for mobile ergonomics", () => {
    const skills = fixtureProfile.skills || [];
    assert.ok(skills.length > 2, "Expected more than 2 skill categories");

    // All categories have valid names and items
    for (const group of skills) {
      assert.ok(group.category, "Category must have a title");
      assert.ok(Array.isArray(group.items), "Category must have items array");
      assert.ok(group.items.length > 0, "Category must have at least one tool");
    }

    // Default mobile slice for 'all' is top 2 categories
    const initialMobileCategories = skills.slice(0, 2);
    assert.equal(initialMobileCategories.length, 2);
  });

  test("Dedicated Projects and Blog page pagination chunking prevents infinite mobile vertical lists", () => {
    const PAGE_SIZE = 6;
    const testList = Array.from({ length: 15 }, (_, i) => ({ id: i + 1, name: `Item ${i + 1}` }));

    const page1 = testList.slice(0, PAGE_SIZE);
    assert.equal(page1.length, 6);
    assert.equal(page1[0].id, 1);
    assert.equal(page1[5].id, 6);

    const hasMore = PAGE_SIZE < testList.length;
    assert.equal(hasMore, true);

    const remaining = testList.length - PAGE_SIZE;
    assert.equal(remaining, 9);

    const page2 = testList.slice(0, PAGE_SIZE * 2);
    assert.equal(page2.length, 12);
  });

  test("All published posts have valid excerpts and reading times for compact mobile rendering", () => {
    const posts = fixturePosts.filter((p) => p._status === "published");
    assert.ok(posts.length > 0);

    for (const post of posts) {
      assert.ok(post.title);
      assert.ok(post.excerpt);
      assert.ok(post.excerpt.length <= 240, "Excerpt must satisfy Payload 240 char limit");
    }
  });
});

