import { notFound } from 'next/navigation';
import Chunks from '../clasicas-ui/chunks/Chunks';
import type { ChunksContent } from '../clasicas-ui/chunks/types';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'chunks-a0-hablar-de-mi', title: 'Chunks A0 · Para hablar de mí', accent: '#19bfb0' };

export default async function Page() {
  const content = (await loadClassicContent(meta.slug)) as unknown as ChunksContent | undefined;
  if (!content) notFound();
  return <Chunks meta={meta} content={content} />;
}
