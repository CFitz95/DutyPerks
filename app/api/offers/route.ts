import { queryPublishedOffers, validOfferFilters } from "../../../lib/published-offers";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const location = params.get("location")?.trim() ?? "";
  const status = params.get("status") ?? "";
  const category = params.get("category") ?? "";
  const headers = { "Cache-Control": "no-store" };

  if (!validOfferFilters(location, status, category) ||
      ["location", "status", "category"].some(key => params.getAll(key).length > 1)) {
    return Response.json({ error: "Invalid offer filters" }, { status: 400, headers });
  }

  try {
    return Response.json(await queryPublishedOffers(location, status, category), { headers });
  } catch {
    return Response.json({ error: "Verified offers are temporarily unavailable" }, { status: 503, headers });
  }
}
