import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdmin, sameOrigin } from "../../../../lib/admin-auth";
import { privateSupabase } from "../../../../lib/private-supabase";
const Id = z.guid();
const price = z.union([z.literal(""), z.string().regex(/^\d{1,7}(\.\d{1,2})?$/)]);
const Offer = z.object({
  title: z.string().trim().min(3).max(200), description: z.string().trim().min(10).max(3000),
  requirements: z.string().trim().min(5).max(3000),
  category: z.enum(["food","hotel","attraction","tour","entertainment","shopping","automotive","fitness","education","financial"]),
  eligibility: z.array(z.enum(["active_duty","reserve_guard","veteran","retired","family"])).min(1),
  startsAt: z.union([z.literal(""), z.string().date()]), expiresAt: z.union([z.literal(""), z.string().date()]),
  noExpiry: z.boolean(), normalPrice: price, militaryPrice: price,
  confirm: z.literal(true)
}).refine(o => o.noExpiry ? !o.expiresAt : !!o.expiresAt, "Choose an expiry date or no published expiry")
  .refine(o => !o.startsAt || !o.expiresAt || o.startsAt <= o.expiresAt, "Invalid date order")
  .refine(o => !o.expiresAt || o.expiresAt >= new Date().toISOString().slice(0,10), "Offer expired");
export async function POST(request: Request) {
  const json = request.headers.get("accept")?.includes("application/json");
  const fail = (message: string, status = 400) => json
    ? NextResponse.json({ saved: false, message }, { status })
    : status === 401 || status === 403 ? new Response(message, { status })
      : NextResponse.redirect(new URL("/admin?notice=review", request.url), 303);
  if (!sameOrigin(request)) return fail("The request origin was rejected. Reopen the dashboard.", 403);
  const admin = await getAdmin();
  if (!admin) return fail("Your administrator session expired. Sign in again.", 401);
  try {
    const form = await request.formData();
    const candidate = Id.parse(form.get("candidate"));
    const action = z.enum(["approve","dismiss","done"]).parse(form.get("action"));
    const existing = form.get("benefit") ? Id.parse(form.get("benefit")) : null;
    let offer = {};
    if (action === "approve") {
      if (!existing && form.get("newOffer") !== "on") throw new Error("Confirm distinct new offer");
      offer = Offer.parse({
        title: form.get("title"), description: form.get("description"), requirements: form.get("requirements"),
        category: form.get("category"), eligibility: form.getAll("eligibility"),
        startsAt: form.get("startsAt"), expiresAt: form.get("expiresAt"), noExpiry: form.get("noExpiry") === "on",
        normalPrice: form.get("normalPrice"), militaryPrice: form.get("militaryPrice"), confirm: form.get("confirm") === "on"
      });
    }
    const db = privateSupabase();
    const fingerprint = form.get("expectedFingerprint");
    if (action === "approve" && fingerprint) {
      const expected = z.string().regex(/^[a-f0-9]{64}$/).parse(fingerprint);
      const {data: snapshot,error: snapshotError} = await db.from("discovery_candidates").select("fingerprint,state").eq("id",candidate).maybeSingle();
      if (snapshotError || snapshot?.state !== "pending" || snapshot.fingerprint !== expected) return fail("The evidence changed or the review closed. Refresh and review again.",409);
    }
    const { data, error } = await db.rpc("review_discovery_offer", { p_candidate: candidate, p_actor: admin.id, p_action: action, p_benefit: existing, p_offer: offer });
    if (error) {
      const expected = ["Review is closed","Review is stale or disabled","An offer with this title already exists; update it instead","Offer expired","Complete offer terms required","Eligibility required","Expiry decision required"];
      const message = expected.find(value => error.message.includes(value));
      return fail(message || "The database rejected the review. Your changes were not confirmed.", 409);
    }
    if (json && action === "approve") {
      if (!data) return fail("The database did not return a saved offer ID.", 502);
      return NextResponse.json({ saved: true });
    }
    return NextResponse.redirect(new URL(`/admin?notice=${action === "approve" ? "saved" : "closed"}`, request.url), 303);
  } catch (error) {
    if (error instanceof z.ZodError) {
      const issue = error.issues[0];
      return fail(issue?.path.length ? "Check " + issue.path.join(" ") + ": " + issue.message : issue?.message || "Check the offer fields.");
    }
    return fail(error instanceof Error && error.message === "Confirm distinct new offer" ? "Confirm this is a distinct new offer." : "The review could not be saved. Check the fields and try again.");
  }
}
