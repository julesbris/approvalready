import type { Metadata } from "next";
import Link from "next/link";

import { PublicShell } from "@/components/public/PublicShell";
import { GUIDE_TOPICS, topicPath, topicStateCount } from "@/lib/guideTopics";

export const metadata: Metadata = {
  title: "Approvals compared by state: granny flats, sheds, owner builders and more",
  description:
    "See how the same approval works in every Australian state and territory: granny flats, sheds and decks, owner builder permits, Airbnb rules, rental standards, licences and more.",
  alternates: { canonical: "/guides/topics" },
};

export default function TopicsPage() {
  return (
    <PublicShell>
      <div className="guides-index">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <Link href="/guides">Guides</Link> · Topics
        </nav>
        <header className="guides-head">
          <p className="eyebrow">Every state, side by side</p>
          <h1 id="topics-title">Approvals compared by state</h1>
          <p className="lede">
            The same approval can work very differently from one state to the next. Pick a
            topic to compare the rules, costs and timeframes, then open your state&apos;s full
            guide.
          </p>
        </header>
        <ul className="guide-cards" aria-labelledby="topics-title">
          {GUIDE_TOPICS.map((t) => (
            <li key={t.slug}>
              <Link className="guide-card" href={topicPath(t)}>
                <span className="guide-card-area">{topicStateCount(t)} states and territories</span>
                <h2>{t.name}</h2>
                <p>{t.intro}</p>
                <span className="guide-card-cta">Compare the states</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PublicShell>
  );
}
