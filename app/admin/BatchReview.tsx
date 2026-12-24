"use client";
import { useState } from "react";
import type { ReviewDraft } from "./ReviewForm";
import { makeDraftForm, requireSaved } from "../../lib/review-save-core.mjs";

export interface BatchItem { id: string; fingerprint: string; name: string; url: string; draft: ReviewDraft }
const statusLabels: Record<string,string> = {active_duty:"Active duty",reserve_guard:"Reserve / Guard (see terms)",veteran:"Veteran",retired:"Retired",family:"Military family"};
export default function BatchReview({items}: {items: BatchItem[]}) {
  const [checked,setChecked] = useState<Record<string,boolean>>({});
  const [results,setResults] = useState<Record<string,{ok:boolean;message:string}>>({});
  const [busy,setBusy] = useState(false);
  const selected = items.filter(item => checked[item.id] && !results[item.id]?.ok);
  if (!items.length) return null;
  async function publish() {
    if (busy || !selected.length) return;
    setBusy(true);
    for (const item of selected) {
      try {
        const form=makeDraftForm(item,checked[item.id]===true);
        const response=await fetch("/api/admin/review",{method:"POST",body:form,headers:{Accept:"application/json"}});
        await requireSaved(response);
        setResults(prev=>({...prev,[item.id]:{ok:true,message:"Verified offer saved."}}));
      } catch (error) {
        setResults(prev=>({...prev,[item.id]:{ok:false,message:error instanceof Error?error.message:"Connection failed; retry."}}));
      }
    }
    setBusy(false);
  }
  return <section style={{border:"1px solid #ddd",borderRadius:10,padding:16,margin:"20px 0"}}>
    <h2>Prepared offers ({items.length})</h2>
    <p>Open each official source and check the details. Select only offers you personally verified. Publishing saves the selected offers individually and leaves unsuccessful ones available for retry. If a draft needs changes, edit it in the full review below.</p>
    {items.map(item => <article key={item.id} style={{borderTop:"1px solid #ddd",padding:"12px 0",overflowWrap:"anywhere"}}>
      <h3>{item.name}: {item.draft.title}</h3>
      <a href={item.url} target="_blank" rel="noopener noreferrer">Open official source</a>
      <p>{item.draft.description}</p><p>{item.draft.requirements}</p>
      <p>Category: {item.draft.category}. Eligibility: {item.draft.eligibility.map(s=>statusLabels[s] ?? s).join(", ")}.</p>
      <p>{item.draft.starts_at ? "Starts "+item.draft.starts_at+". " : ""}{item.draft.expires_at?"Expires "+item.draft.expires_at+".":"No published expiration date."} {item.draft.normal_price!=null && item.draft.military_price!=null ? "Normal $"+item.draft.normal_price+"; military $"+item.draft.military_price+".":""}</p>
      <label style={{display:"flex",alignItems:"flex-start",gap:8}}><input type="checkbox" disabled={busy || results[item.id]?.ok} checked={!!checked[item.id]} onChange={e=>setChecked(prev=>({...prev,[item.id]:e.target.checked}))}/> I verified these terms and confirm this is a distinct offer.</label>
      {results[item.id] && <p role={results[item.id].ok?"status":"alert"}>{results[item.id].ok?"Saved: ":"Not saved: "}{results[item.id].message}</p>}
    </article>)}
    <button type="button" disabled={busy || !selected.length} onClick={publish}>{busy?"Saving selected offers…":"Publish "+selected.length+" selected verified offer"+(selected.length===1?"":"s")}</button>
    <p role="status" aria-live="polite">{Object.values(results).filter(r=>r.ok).length} saved; {Object.values(results).filter(r=>!r.ok).length} not saved. Refresh the page to update the full queue.</p>
  </section>
}
