import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'lo-que-el-dinero-no-compra', title: 'Lo que el dinero no compra', kicker: 'Conversación', image: '/conversation-classics/lo-que-el-dinero-no-compra.webp', escena: 'fiesta' as const, formato: 'tragamonedas' as const, accent: '#b7791f' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
