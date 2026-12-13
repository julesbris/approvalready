import {
  GUIDE_TOPICS,
  guideTopic,
  otherStates,
  topicDescription,
  topicGuides,
  topicJsonLd,
  topicPath,
  topicsOf,
} from "@/lib/guideTopics";
import { PUBLIC_GUIDES, publicGuide } from "@/lib/publicGuides";
import { sitemapPaths } from "@/lib/site";

describe("guide topics", () => {
  it("only lists guides that exist, with at least two states each", () => {
    const kinds = new Set(PUBLIC_GUIDES.map((g) => g.kind));
    for (const topic of GUIDE_TOPICS) {
      const missing = topic.kinds.filter((k) => !kinds.has(k));
      expect(missing, topic.slug).toEqual([]);
      expect(new Set(topicGuides(topic).map((g) => g.state.code)).size).toBeGreaterThan(1);
    }
    const slugs = GUIDE_TOPICS.map((t) => t.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("covers the new granny flat, shed, owner builder and rental guides in every state", () => {
    for (const slug of ["granny-flat", "shed-patio-deck-approval", "owner-builder"]) {
      const states = topicGuides(guideTopic(slug)!).map((g) => g.state.code);
      expect(states, slug).toEqual(["QLD", "NSW", "VIC", "WA", "SA", "TAS", "ACT", "NT"]);
    }
    expect(publicGuide("nsw", "granny-flat")?.kind).toBe("NSW_GRANNY_FLAT");
    expect(publicGuide("vic", "short-term-rental")?.kind).toBe("VIC_SHORT_TERM_RENTAL");
  });

  it("links a guide to the same approval in the other states", () => {
    const nsw = publicGuide("nsw", "granny-flat")!;
    expect(topicsOf(nsw).map((t) => t.slug)).toEqual(["granny-flat"]);
    const others = otherStates(nsw);
    expect(others).toHaveLength(7);
    expect(others.every((g) => g.state.code !== "NSW")).toBe(true);
  });

  it("gives each topic a page, a description and structured data, all in the sitemap", () => {
    const topic = guideTopic("granny-flat")!;
    expect(topicPath(topic)).toBe("/guides/topics/granny-flat");
    expect(topicDescription(topic)).toContain("8 states");
    const ld = topicJsonLd(topic, "https://approvalready.au") as { "@graph": { "@type": string }[] };
    expect(ld["@graph"].map((n) => n["@type"])).toEqual([
      "CollectionPage",
      "BreadcrumbList",
      "Organization",
    ]);
    const paths = sitemapPaths();
    expect(paths).toContain("/guides/topics");
    for (const t of GUIDE_TOPICS) expect(paths).toContain(topicPath(t));
  });
});
