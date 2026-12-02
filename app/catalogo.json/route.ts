import { catalogo } from "../citabilidad";

export const dynamic = "force-static";

/** Public catalogue of worksheets for agents and other sites; CORS is open on purpose (read-only, public data). */
export function GET() {
  return new Response(JSON.stringify(catalogo(), null, 1), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
      "access-control-allow-origin": "*",
      "access-control-allow-methods": "GET, HEAD, OPTIONS",
    },
  });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: { "access-control-allow-origin": "*", "access-control-allow-methods": "GET, HEAD, OPTIONS", "access-control-max-age": "86400" } });
}
