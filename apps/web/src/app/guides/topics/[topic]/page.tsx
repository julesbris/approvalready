import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PublicShell } from "@/components/public/PublicShell";
import { TopicGuides } from "@/components/public/TopicGuides";
import {
  GUIDE_TOPICS,
  guideTopic,
  topicDescription,
  topicJsonLd,
  topicPath,
} from "@/lib/guideTopics";
import { jsonLdScript } from "@/lib/publicGuides";
import { INDEX_UNVERIFIED_GUIDES, PUBLIC_SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ topic: string }> };

export const dynamicParams = false;

/** One approval compared across every state, at `/guides/topics/<slug>`. */
export function generateStaticParams() {
  return GUIDE_TOPICS.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = guideTopic((await params).topic);
  if (!topic) return {};
  const description = topicDescription(topic);
  return {
    title: topic.question,
    description,
    alternates: { canonical: topicPath(topic) },
    openGraph: {
      title: topic.question,
      description,
      type: "website",
      url: topicPath(topic),
      siteName: "ApprovalReady",
      locale: "en_AU",
    },
    robots: INDEX_UNVERIFIED_GUIDES ? undefined : { index: false, follow: true },
  };
}

export default async function TopicPage({ params }: Props) {
  const topic = guideTopic((await params).topic);
  if (!topic) notFound();
  return (
    <PublicShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(topicJsonLd(topic, PUBLIC_SITE_URL)) }}
      />
      <TopicGuides topic={topic} />
    </PublicShell>
  );
}
