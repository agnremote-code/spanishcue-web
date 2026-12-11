import { notFound } from 'next/navigation';
import HablaYa from '../clasicas-ui/habla-ya/HablaYa';
import type { HablaYaContent } from '../clasicas-ui/habla-ya/types';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'habla-ya-ciudad', title: 'Habla ya 3 · Moverte por la ciudad', accent: '#1f9d8b' };

export default async function Page() {
  const content = (await loadClassicContent(meta.slug)) as unknown as HablaYaContent | undefined;
  if (!content) notFound();
  return <HablaYa meta={meta} content={content} />;
}
