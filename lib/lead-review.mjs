// Research drafts are suggestions, never proof. Only an authorized review can publish.
export const categories=['food','hotel','attraction','tour','entertainment','shopping','automotive','fitness','education','financial'];
export const groups=['active_duty','reserve_guard','veteran','retired','family'];
export function prepareLead(lead) {
  const d=lead.review_draft && typeof lead.review_draft==='object' && !Array.isArray(lead.review_draft)?lead.review_draft:{};
  const str=(key,fallback='',max=3000)=>typeof d[key]==='string' && d[key].trim().length<=max?d[key].trim():fallback;
  const date=key=>/^\d{4}-\d{2}-\d{2}$/.test(str(key))?str(key):'';
  const price=key=>typeof d[key]==='number' && Number.isFinite(d[key]) && d[key]>=0 && d[key]<10000000?String(d[key]):'';
  return {
    businessName:str('businessName',lead.business_name,160),
    address:str('address','',200),city:str('city','',100),state:str('state','',2),postalCode:str('postalCode','',10),
    title:str('title','',200),description:str('description',[lead.offer_summary,lead.redemption_notes].filter(Boolean).join('\n').slice(0,3000)),
    requirements:str('requirements',lead.eligibility_notes),category:categories.includes(d.category)?d.category:'',
    eligibility:Array.isArray(d.eligibility)?[...new Set(d.eligibility.filter(s=>groups.includes(s)))]:[],
    startsAt:date('startsAt'),expiresAt:date('expiresAt'),noExpiry:d.noExpiry===true && !date('expiresAt'),
    normalPrice:price('normalPrice'),militaryPrice:price('militaryPrice')
  };
}
