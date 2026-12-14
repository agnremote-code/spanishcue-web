import { segmentResponse } from "../sitemap-segments";

export const dynamic = "force-static";

/** Segment «new» of the sitemap (app/sitemap-segments.ts). */
export function GET() {
  return segmentResponse("new");
}
