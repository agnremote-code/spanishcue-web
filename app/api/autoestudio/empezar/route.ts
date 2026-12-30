import { env } from "cloudflare:workers";
import { startHomework } from "../../../deberes/start-homework";
import { shareError } from "../../../autoestudio/share/server";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  // Wrapped so the Workers runtime always calls fetch with the global receiver.
  try { return await startHomework(request, env as never, (input, init) => fetch(input, init)); } catch (error) { return shareError(error); }
}
