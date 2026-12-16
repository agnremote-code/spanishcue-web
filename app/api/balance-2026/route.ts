import { env } from 'cloudflare:workers';
import { ReviewError, readReviewRequest, saveReview } from '../../balance-2026/review';

export const dynamic = 'force-dynamic';
const headers = { 'Cache-Control': 'private, no-store' };

export async function POST(request: Request) {
  try {
    const { key, review } = await readReviewRequest(request);
    return Response.json(await saveReview(env.DB, key, review), { status: 201, headers });
  } catch (error) {
    if (error instanceof ReviewError) return Response.json({ error: error.message }, { status: error.status, headers });
    console.error('balance-2026 save failed', error instanceof Error ? error.message : 'unknown');
    return Response.json({ error: 'No se pudo enviar. Prueba de nuevo en un momento.' }, { status: 503, headers });
  }
}
