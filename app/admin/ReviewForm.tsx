"use client";
import { useState, type FormEvent } from "react";
import { requireSaved } from "../../lib/review-save-core.mjs";
export interface EditableOffer {
  id: string; title: string; description: string; requirements: string | null;
  category: string; starts_at: string | null; expires_at: string | null;
  normal_price: number | null; military_price: number | null; eligibility: string[];
}
export type ReviewDraft = Omit<EditableOffer, "id">;
const statuses = [["active_duty","Active Duty"],["reserve_guard","Reserve / Guard"],["veteran","Veteran"],["retired","Retired"],["family","Military Family"]];
const categories = ["food","hotel","attraction","tour","entertainment","shopping","automotive","fitness","education","financial"];
export default function ReviewForm({ candidate, offers, draft }: { candidate: string; offers: EditableOffer[]; draft?: ReviewDraft }) {
  const [selected, setSelected] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const offer = offers.find(o => o.id === selected) ?? (!selected ? draft : undefined);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    setSaved(false);
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!form.checkValidity()) {
      setMessage("Not saved: complete the required fields and both confirmation boxes.");
      form.reportValidity();
      return;
    }
    if (!data.getAll("eligibility").length) { setMessage("Not saved: select at least one eligible group."); return; }
    if (Boolean(data.get("expiresAt")) === (data.get("noExpiry") === "on")) {
      setMessage("Not saved: choose either an expiration date or no published expiration date, not both."); return;
    }
    setSaving(true); setMessage("Saving…");
    try {
      const response = await fetch("/api/admin/review", { method: "POST", body: data, headers: { Accept: "application/json" } });
      await requireSaved(response);
      setSaved(true); setMessage("Verified offer saved successfully. You can now close this review.");
    } catch (error) {
      setMessage("Not saved: " + (error instanceof Error ? error.message : "Connection failed. Try again."));
    } finally { setSaving(false); }
  }
  return <form key={selected} action="/api/admin/review" method="post" noValidate onSubmit={submit} style={{ display: "grid", gap: 10 }}>
    {!selected && draft && <p><strong>Prepared draft:</strong> Read the official source and confirm the details below before saving. Nothing is verified yet.</p>}
    <input type="hidden" name="candidate" value={candidate} />
    <input type="hidden" name="action" value="approve" />
    <label>Update an existing offer, or add a distinct one<br />
      <select name="benefit" value={selected} onChange={e => { setSelected(e.target.value); setMessage(""); setSaved(false); }}>
        <option value="">New offer</option>{offers.map(o => <option key={o.id} value={o.id}>{o.title}</option>)}
      </select>
    </label>
    {!selected && <label><input type="checkbox" name="newOffer" required /> This is a distinct offer, not a duplicate of one listed above.</label>}
    <label>Offer title<br /><input name="title" required minLength={3} maxLength={200} defaultValue={offer?.title ?? ""} style={{ width: "100%" }} /></label>
    <label>Description and prices by purchase method<br /><textarea name="description" required minLength={10} maxLength={3000} rows={4} defaultValue={offer?.description ?? ""} style={{ width: "100%" }} /></label>
    <label>Eligibility restrictions, required ID, guest limits, exclusions<br /><textarea name="requirements" required minLength={5} maxLength={3000} rows={4} defaultValue={offer?.requirements ?? ""} style={{ width: "100%" }} /></label>
    <label>Category <select name="category" defaultValue={offer?.category ?? "attraction"}>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
    <fieldset><legend>Eligible groups (explain any narrower conditions above)</legend>{statuses.map(([key,label]) => <label key={key} style={{ display: "block" }}><input type="checkbox" name="eligibility" value={key} defaultChecked={offer?.eligibility.includes(key) ?? false} /> {label}</label>)}</fieldset>
    <label>Starts on, if stated <input name="startsAt" type="date" defaultValue={offer?.starts_at ?? ""} /></label>
    <label>Expires on <input name="expiresAt" type="date" defaultValue={offer?.expires_at ?? ""} /></label>
    <label><input type="checkbox" name="noExpiry" defaultChecked={!!offer && !offer.expires_at} /> Source does not publish an expiration date (leave date empty).</label>
    <label>Comparable normal price, if confirmed <input name="normalPrice" type="number" min="0" step="0.01" max="9999999" defaultValue={offer?.normal_price ?? ""} /></label>
    <label>Eligible price, if confirmed <input name="militaryPrice" type="number" min="0" step="0.01" max="9999999" defaultValue={offer?.military_price ?? ""} /></label>
    <p>Use prices for the same ticket and purchase method. Leave unknown prices blank. Never assume a year, discount, or eligibility.</p>
    <label><input type="checkbox" name="confirm" required /> I opened the official source and confirmed every term above, including dates and any conflicting wording.</label>
    <button type="submit" disabled={saving}>{saving ? "Saving…" : "Save verified offer"}</button>
    {message && <p role={saved ? "status" : "alert"} aria-live="polite" style={{fontWeight:600, overflowWrap:"anywhere"}}>{message}</p>}
  </form>;
}
