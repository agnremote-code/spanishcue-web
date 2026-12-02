import { fichaContent } from "../material-ele/ficha-content";
import { llmsFullTxt } from "../llms-full";
import { guiaWithBody } from "../guide-bodies";

export const dynamic = "force-static";

/** Full Markdown of the free worksheets and the guides, for AI assistants (see app/llms-full.ts). */
export async function GET() {
  return new Response(await llmsFullTxt((id) => fichaContent(id, false), guiaWithBody), {
    headers: { "content-type": "text/markdown; charset=utf-8", "cache-control": "public, max-age=0, must-revalidate" },
  });
}
