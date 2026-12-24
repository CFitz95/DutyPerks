import "server-only";
import { z } from "zod";
import { supabaseServer } from "./supabase";

export const statuses = [
  ["active_duty", "Active Duty"], ["reserve_guard", "Reserve / Guard"],
  ["veteran", "Veteran"], ["retired", "Retired"], ["family", "Military Family"]
] as const;
export const categories = [
  ["food", "Food"], ["hotel", "Hotels"], ["attraction", "Attractions"],
  ["tour", "Tours"], ["entertainment", "Entertainment"], ["shopping", "Shopping"],
  ["automotive", "Automotive"], ["fitness", "Fitness"], ["education", "Education"],
  ["financial", "Financial"]
] as const;
const SourceUrl = z.string().url().refine(url => new URL(url).protocol === "https:");
export const Benefits = z.array(z.object({
  // PostgreSQL UUID columns also contain legacy seeded IDs without RFC variant bits.
  id: z.guid(), title: z.string(), description: z.string(),
  category: z.string(), requirements: z.string().nullable(),
  business_name: z.string(), city: z.string(), state: z.string(),
  postal_code: z.string().nullable(), eligibility: z.array(z.string()),
  source_url: SourceUrl, source_name: z.string().nullable(),
  verified_at: z.string().datetime({ offset: true }),
  expires_at: z.string().date().nullable()
})).max(100);

export function validOfferFilters(location: string, status: string, category: string) {
  return location.length <= 120 &&
    (!status || statuses.some(([key]) => key === status)) &&
    (!category || categories.some(([key]) => key === category));
}

export async function queryPublishedOffers(location: string, status: string, category: string) {
  const { data, error, status: responseStatus } = await supabaseServer().rpc("search_verified_benefits", {
    p_location: location, p_status: status, p_category: category,
  });
  if (error) {
    console.error("DutyPerks catalog query failed", {
      status: responseStatus,
      code: /^[A-Z0-9]{1,24}$/.test(error.code ?? "") ? error.code : "unavailable",
    });
    throw new Error("Benefits query failed");
  }
  return Benefits.parse(data);
}
