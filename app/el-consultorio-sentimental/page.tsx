import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'el-consultorio-sentimental', title: 'El consultorio sentimental de la radio', kicker: 'Conversación', image: '/conversation-classics/el-consultorio-sentimental.webp', escena: 'noche' as const, formato: 'cartas' as const, accent: '#c2255c' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
