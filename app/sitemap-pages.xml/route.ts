import { segmentResponse } from "../sitemap-segments";

export const dynamic = "force-static";

/** Segment «pages» of the sitemap (app/sitemap-segments.ts). */
export function GET() {
  return segmentResponse("pages");
}
