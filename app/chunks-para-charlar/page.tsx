import { notFound } from 'next/navigation';
import Chunks from '../clasicas-ui/chunks/Chunks';
import type { ChunksContent } from '../clasicas-ui/chunks/types';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'chunks-para-charlar', title: 'Chunks 1 · Para charlar', accent: '#ff5a6e' };

export default async function Page() {
  const content = (await loadClassicContent(meta.slug)) as unknown as ChunksContent | undefined;
  if (!content) notFound();
  return <Chunks meta={meta} content={content} />;
}
