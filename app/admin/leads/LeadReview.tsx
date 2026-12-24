'use client';
import {useState,type FormEvent} from 'react';
import {prepareLead,categories,groups} from '../../../lib/lead-review.mjs';
import {requireSaved} from '../../../lib/review-save-core.mjs';
const labels:Record<string,string>={active_duty:'Active duty',reserve_guard:'Reserve / Guard',veteran:'Veteran',retired:'Retired',family:'Military family'};
type Lead={id:string;revision:string;business_name:string;destination:string;offer_summary:string;eligibility_notes:string;redemption_notes:string;research_notes:string;review_draft?:unknown};
export default function LeadReview({lead,official}:{lead:Lead;official:string}) {
 const d=prepareLead(lead),[busy,setBusy]=useState(false),[saved,setSaved]=useState(false),[message,setMessage]=useState('');
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(busy||saved)return;const form=new FormData(e.currentTarget);
  if(!form.getAll('eligibility').length){setMessage('Select at least one confirmed eligibility group.');return;}
  if(Boolean(form.get('expiresAt'))===(form.get('noExpiry')==='on')){setMessage('Choose an expiration date or no published expiration date.');return;}
  setBusy(true);setMessage('Saving…');
  try{await requireSaved(await fetch('/api/admin/leads/publish',{method:'POST',body:form,headers:{Accept:'application/json'}}));setSaved(true);setMessage('Verified offer saved. Refresh to update the inbox.');}
  catch(err){setMessage('Not saved: '+(err instanceof Error?err.message:'Try again.'));}
  finally{setBusy(false);}
 }
 if(saved)return <p role="status">{message}</p>;
 return <details style={{marginTop:12}}><summary style={{cursor:'pointer',fontWeight:600}}>Review and publish prepared offer</summary>
  <p>Research suggestions are prefilled where available. Open the <a href={official} target="_blank" rel="noopener noreferrer">official source</a> and correct every field before publishing. Use one actual US location; nationwide offers need a separate location review. New addresses will need coordinate review before appearing in distance searches.</p>
  <form onSubmit={submit} style={{display:'grid',gap:12,maxWidth:720}}>
   <input type="hidden" name="lead" value={lead.id}/><input type="hidden" name="revision" value={lead.revision}/>
   <label>Business name <input name="businessName" defaultValue={d.businessName} required maxLength={160}/></label>
   <p>Research destination: {lead.destination || 'Not specified'}</p>
   <label>Street address <input name="address" defaultValue={d.address} required maxLength={200}/></label>
   <label>City <input name="city" defaultValue={d.city} required maxLength={100}/></label>
   <label>State (2 letters) <input name="state" defaultValue={d.state} required pattern="[A-Za-z]{2}" maxLength={2}/></label>
   <label>ZIP code <input name="postalCode" defaultValue={d.postalCode} required pattern="[0-9]{5}(-[0-9]{4})?" inputMode="numeric"/></label>
   <label>Offer title <input name="title" defaultValue={d.title} required minLength={3} maxLength={200}/></label>
   <label>Description and redemption <textarea name="description" defaultValue={d.description} required minLength={10} maxLength={3000} rows={4}/></label>
   <label>Eligibility, ID, exclusions and guest limits <textarea name="requirements" defaultValue={d.requirements} required minLength={5} maxLength={3000} rows={4}/></label>
   <label>Category <select name="category" defaultValue={d.category} required><option value="">Choose category</option>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
   <fieldset><legend>Confirmed eligible groups</legend>{groups.map(g=><label key={g} style={{display:'block'}}><input type="checkbox" name="eligibility" value={g} defaultChecked={d.eligibility.includes(g)}/> {labels[g]}</label>)}</fieldset>
   <label>Starts (if stated) <input name="startsAt" type="date" defaultValue={d.startsAt}/></label>
   <label>Expires <input name="expiresAt" type="date" defaultValue={d.expiresAt}/></label>
   <label><input type="checkbox" name="noExpiry" defaultChecked={d.noExpiry}/> No published expiration date</label>
   <label>Comparable normal price (if confirmed) <input name="normalPrice" type="number" min="0" max="9999999" step=".01" defaultValue={d.normalPrice}/></label>
   <label>Military price (if confirmed) <input name="militaryPrice" type="number" min="0" max="9999999" step=".01" defaultValue={d.militaryPrice}/></label>
   <label><input type="checkbox" name="distinct" required/> This is a distinct offer, and I checked that the business and address do not duplicate an existing location or offer.</label>
   <label><input type="checkbox" name="confirm" required/> I opened the official source and confirmed the location, eligibility, prices, redemption and dates.</label>
   <button disabled={busy} type="submit">{busy?'Saving…':'Publish verified offer'}</button>
   {message&&<p role="alert" aria-live="polite">{message}</p>}
  </form>
 </details>;
}
