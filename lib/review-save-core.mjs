// Client success must be explicitly acknowledged by the authenticated server.
export async function requireSaved(response) {
  if (response.redirected) throw new Error("Your session may have expired. Reopen the dashboard and sign in if needed.");
  let result;
  try { result = await response.json(); }
  catch { throw new Error("The server did not confirm the save. Try again."); }
  if (!response.ok || result?.saved !== true) throw new Error(result?.message || "The offer was not saved.");
}
export function makeDraftForm(item, confirmed) {
  if (confirmed !== true) throw new Error("Confirm every offer before publishing.");
  const d = item.draft;
  const form = new FormData();
  const fields = {
    candidate: item.id, expectedFingerprint: item.fingerprint, action:"approve", benefit:"",
    newOffer:"on", confirm:"on", title:d.title, description:d.description, requirements:d.requirements ?? "",
    category:d.category, startsAt:d.starts_at ?? "", expiresAt:d.expires_at ?? "",
    normalPrice:d.normal_price?.toString() ?? "", militaryPrice:d.military_price?.toString() ?? ""
  };
  Object.entries(fields).forEach(([key,value])=>form.set(key,value));
  if (!d.expires_at) form.set("noExpiry","on");
  d.eligibility.forEach(status=>form.append("eligibility",status));
  return form;
}
