import { fichaContent } from "../material-ele/ficha-content";
import { llmsFullTxt } from "../llms-full";
import { guiaWithBody } from "../guide-bodies";

export const dynamic = "force-static";

/** Full Markdown of the free worksheets and the guides, for AI assistants (see app/llms-full.ts). */
export async function GET() {
  try {
    return new Response(await llmsFullTxt((id) => fichaContent(id, false), guiaWithBody), {
      headers: { "content-type": "text/markdown; charset=utf-8", "cache-control": "public, max-age=0, must-revalidate" },
    });
  } catch (error) {
    // No secrets in these messages (lesson ids and module names only); a visible reason beats an empty 500.
    const reason = error instanceof Error ? `${error.name}: ${error.message}`.slice(0, 300) : "unknown";
    console.error("llms-full.txt failed", reason);
    return new Response(`llms-full.txt no disponible ahora mismo. Motivo: ${reason}\n`, { status: 503, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "retry-after": "60" } });
  }
}
