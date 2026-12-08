import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'el-tribunal-de-las-cosas-pequenas', title: 'El tribunal de las cosas pequeñas', kicker: 'Conversación', image: '/conversation-classics/el-tribunal-de-las-cosas-pequenas.webp', escena: 'arcade' as const, formato: 'timer' as const, accent: '#7b2cff' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
