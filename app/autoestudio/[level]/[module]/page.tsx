import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fullAccessFromHeaders } from "../../../access-policy";
import { isFreeAutoestudioModule, modulePath } from "../../access";
import { moduleClips } from "../../curriculum/audio-clips";
import { findModuleSummary, loadModule, neighbours } from "../../curriculum/course";
import { levelMeta } from "../../curriculum/levels";
import { objectiveTopics } from "../../curriculum/objective-topics";
import { shareOpensAllLevels, shareSessionFromHeaders } from "../../session-display";
import ModulePlayer from "../../ModulePlayer";
import audioManifest from "../../audio-manifest.json";
import { recommendationCatalog } from "../../errors/catalog";

export async function generateMetadata({ params }: { params: Promise<{ level: string; module: string }> }): Promise<Metadata> {
  const { level, module: slug } = await params;
  const mod = findModuleSummary(level, slug);
  if (!mod) return {};
  return {
    title: `${mod.title} · ${mod.level.toUpperCase()} semana ${mod.week} | Autoestudio SPANISHCUE`,
    description: mod.canDo,
  };
}

export default async function Page({ params }: { params: Promise<{ level: string; module: string }> }) {
  const { level: levelId, module: slug } = await params;
  const loaded = await loadModule(levelId, slug);
  const level = levelMeta(levelId);
  if (!loaded || !level) notFound();
  const mod = loaded.module;

  const path = modulePath(mod.level, mod.week);
  const h = await headers();
  const fullAccess = fullAccessFromHeaders(h);
  const session = shareSessionFromHeaders(h);
  const allLevels = shareOpensAllLevels(h);
  const levelAccess = fullAccess || allLevels || session?.level === mod.level;
  // The Worker already redirects locked requests; this keeps the page fail-closed too.
  if (!isFreeAutoestudioModule(path) && !levelAccess) {
    return (
      <main className="ae-locked">
        <img src="/brand/mascot/standing-crossed.webp" alt="" width="600" height="900" style={{ display: "block", height: 220, width: "auto", margin: "0 auto 12px" }} />
        <h1>Autoestudio · {level.code}</h1>
        <p>Esta semana es parte de SpanishCue PRO.</p>
        <Link href={`/acceso?returnTo=${encodeURIComponent(path)}`}>Desbloquear con PRO</Link>
      </main>
    );
  }

  const { previous, next } = neighbours(mod);
  const objectives = [
    ...mod.newObjectives.map((id) => ({ id, topic: objectiveTopics[id] ?? id, isNew: true })),
    ...mod.reviewObjectives.map((id) => ({ id, topic: objectiveTopics[id] ?? id, isNew: false })),
  ];
  const related = mod.related ?? [];
  const recorded = (audioManifest as { clips: Record<string, string> }).clips;
  const clips = Object.fromEntries(moduleClips(mod).filter((clip) => recorded[clip.key]).map((clip) => [clip.key, recorded[clip.key]]));
  const nextLocked = Boolean(next && !next.free && !fullAccess && !allLevels && session?.level !== next.level);
  return (
    <ModulePlayer
      module={mod}
      session={session}
      level={{ id: level.id, code: level.code, name: level.name, color: level.color, mascot: level.mascot, support: level.support }}
      objectives={objectives}
      previous={previous}
      next={next}
      related={related}
      audio={clips}
      nextLocked={nextLocked}
      recommendations={recommendationCatalog(mod.level)}
      fullAccess={fullAccess}
      english={loaded.english ?? undefined}
    />
  );
}
