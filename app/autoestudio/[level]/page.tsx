import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { fullAccessFromHeaders } from "../../access-policy";
import { publishedLevels } from "../curriculum/course";
import { shareOpensAllLevels, shareSessionFromHeaders } from "../session-display";
import LevelMap from "../LevelMap";
import { homeworkTopics, topicPath } from "../topics";

export function generateStaticParams() {
  return publishedLevels().map((level) => ({ level: level.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ level: string }> }): Promise<Metadata> {
  const { level: id } = await params;
  const level = publishedLevels().find((candidate) => candidate.id === id);
  if (!level) return {};
  return {
    title: `Autoestudio ${level.code}: ${level.name} | SPANISHCUE`,
    description: `${level.modules.length} semanas de autoestudio ${level.code}. ${level.outcome}`,
  };
}

export default async function Page({ params }: { params: Promise<{ level: string }> }) {
  const { level: id } = await params;
  const levels = publishedLevels();
  const index = levels.findIndex((candidate) => candidate.id === id);
  if (index < 0) notFound();
  const next = levels[index + 1];
  const h = await headers();
  const session = shareSessionFromHeaders(h);
  const topics = homeworkTopics.filter((topic) => topic.level === id).map((topic) => ({ href: topicPath(topic.slug), title: topic.title, canDo: topic.canDo, minutes: topic.minutes }));
  return <LevelMap level={levels[index]} fullAccess={fullAccessFromHeaders(h) || shareOpensAllLevels(h) || session?.level === id} session={session} nextLevel={next ? { id: next.id, code: next.code } : null} topics={topics} />;
}
