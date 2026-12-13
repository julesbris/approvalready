import Link from "next/link";

import { GUIDE_TOPICS, type GuideTopic, topicGuides, topicPath } from "@/lib/guideTopics";

/** Text cut at a word to `limit` characters ("e.g." would end a first sentence too early). */
function clip(text: string, limit: number): string {
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[ ,.;:(]+$/, "")}…`;
}

/**
 * One approval compared across every state: a short table (state, cost, time) for a quick
 * look, then each state's answer with a link to its full guide.
 */
export function TopicGuides({ topic }: { topic: GuideTopic }) {
  const guides = topicGuides(topic);
  return (
    <div className="guides-index">
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <Link href="/guides">Guides</Link> · <Link href="/guides/topics">Topics</Link> ·{" "}
        {topic.name}
      </nav>
      <header className="guides-head">
        <p className="eyebrow">{topic.name} · every state</p>
        <h1 id="topic-title">{topic.question}</h1>
        <p className="lede">
          {topic.intro} Each state&apos;s guide has the steps in order, official forms, fees,
          timeframes and who to contact, gathered from official government sources.
        </p>
        <ul className="guide-jump" aria-label="Jump to a state">
          {guides.map((g) => (
            <li key={g.kind}>
              <a href={`#${g.state.segment}-${g.slug}`}>{g.state.code}</a>
            </li>
          ))}
        </ul>
      </header>
      <section className="guide-group" aria-labelledby="compare">
        <h2 id="compare">At a glance</h2>
        <div className="table-scroll">
          <table className="usage-table topic-table">
            <thead>
              <tr>
                <th scope="col">State</th>
                <th scope="col">Cost</th>
                <th scope="col">How long</th>
              </tr>
            </thead>
            <tbody>
              {guides.map((g) => (
                <tr key={g.kind}>
                  <th scope="row">
                    <Link href={g.path}>{g.state.name}</Link>
                  </th>
                  <td>{g.cost_summary ? clip(g.cost_summary, 240) : "See the guide"}</td>
                  <td>{g.timeframe ? clip(g.timeframe, 200) : "See the guide"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      {guides.map((g) => (
        <section
          key={g.kind}
          id={`${g.state.segment}-${g.slug}`}
          className="guide-group"
          aria-labelledby={`${g.state.segment}-${g.slug}-title`}
        >
          <h2 id={`${g.state.segment}-${g.slug}-title`}>{g.state.name}</h2>
          <p>{g.summary}</p>
          <p>
            <Link href={g.path}>
              Read the full {g.state.name} guide: {g.steps.length} steps
              {g.forms.length > 0 ? `, ${g.forms.length} official forms` : ""}, fees and
              contacts
            </Link>
          </p>
        </section>
      ))}
      <section className="guide-group" aria-labelledby="other-topics">
        <h2 id="other-topics">Other approvals compared by state</h2>
        <ul className="guide-jump">
          {GUIDE_TOPICS.filter((t) => t.slug !== topic.slug).map((t) => (
            <li key={t.slug}>
              <Link href={topicPath(t)}>{t.name}</Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
