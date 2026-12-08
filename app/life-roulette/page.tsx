import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

// 2026-12-08: the A2-only roulette became a classic on the escenas engine with all
// seven levels (life topics, Ale's rule: general adult themes, deep open questions).
// data.ts keeps the original A2 bank and the Argentine slang cards for reference.
const meta = { slug: 'life-roulette', title: 'La ruleta de tu vida', kicker: 'Conversación', image: '/conversation-classics/life-roulette.webp', escena: 'pop' as const, formato: 'ruleta' as const, accent: '#7c3aed' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
