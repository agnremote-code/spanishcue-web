import { notFound } from 'next/navigation';
import HablaYa from '../clasicas-ui/habla-ya/HablaYa';
import type { HablaYaContent } from '../clasicas-ui/habla-ya/types';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'habla-ya-restaurante', title: 'Habla ya 2 · En el restaurante', accent: '#f08a24' };

export default async function Page() {
  const content = (await loadClassicContent(meta.slug)) as unknown as HablaYaContent | undefined;
  if (!content) notFound();
  return <HablaYa meta={meta} content={content} />;
}
