import { notFound } from 'next/navigation';
import Chunks from '../clasicas-ui/chunks/Chunks';
import type { ChunksContent } from '../clasicas-ui/chunks/types';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'chunks-a0-para-pedir', title: 'Chunks A0 · Para pedir', accent: '#ff8a3d' };

export default async function Page() {
  const content = (await loadClassicContent(meta.slug)) as unknown as ChunksContent | undefined;
  if (!content) notFound();
  return <Chunks meta={meta} content={content} />;
}
