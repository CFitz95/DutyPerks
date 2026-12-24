import {NextResponse} from 'next/server';
import {z} from 'zod';
import {getAdmin,sameOrigin} from '../../../../../lib/admin-auth';
import {privateSupabase} from '../../../../../lib/private-supabase';
import {safeLeadUrl} from '../../../../../lib/leads-core.mjs';
export const runtime='nodejs';
const price=z.union([z.literal(''),z.string().regex(/^\d{1,7}(\.\d{1,2})?$/)]);
const date=z.union([z.literal(''),z.string().date()]);
const input=z.object({
 businessName:z.string().trim().min(2).max(160),address:z.string().trim().min(5).max(200),city:z.string().trim().min(2).max(100),state:z.string().regex(/^[A-Za-z]{2}$/).transform(s=>s.toUpperCase()),postalCode:z.string().regex(/^\d{5}(-\d{4})?$/),
 title:z.string().trim().min(3).max(200),description:z.string().trim().min(10).max(3000),requirements:z.string().trim().min(5).max(3000),
 category:z.enum(['food','hotel','attraction','tour','entertainment','shopping','automotive','fitness','education','financial']),
 eligibility:z.array(z.enum(['active_duty','reserve_guard','veteran','retired','family'])).min(1).max(5),
 startsAt:date,expiresAt:date,noExpiry:z.boolean(),normalPrice:price,militaryPrice:price,distinct:z.literal(true),confirm:z.literal(true)
}).refine(o=>o.noExpiry?!o.expiresAt:!!o.expiresAt,'Choose an expiry date or no published expiry')
.refine(o=>!o.startsAt||!o.expiresAt||o.startsAt<=o.expiresAt,'Invalid date order')
.refine(o=>!o.expiresAt||o.expiresAt>=new Date().toISOString().slice(0,10),'Offer expired');
export async function POST(request:Request){
 const fail=(message:string,status=400)=>NextResponse.json({saved:false,message},{status});
 if(!sameOrigin(request))return fail('Request origin rejected.',403);
 const actor=await getAdmin();if(!actor)return fail('Sign in again.',401);
 try{
  // Limit actual request bytes before decoding.
  const reader=request.body?.getReader();if(!reader)return fail('Missing body');
  const chunks:Uint8Array[]=[];let size=0;
  try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>32000)return fail('Request too large',413);chunks.push(value);}}finally{await reader.cancel().catch(()=>{});}
  const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
  const f=await new Response(bytes,{headers:{'content-type':request.headers.get('content-type')??''}}).formData();
  const id=z.guid().parse(f.get('lead')),revision=z.guid().parse(f.get('revision'));
  const offer=input.parse({...Object.fromEntries(f),eligibility:f.getAll('eligibility'),noExpiry:f.get('noExpiry')==='on',confirm:f.get('confirm')==='on',distinct:f.get('distinct')==='on'});
  const db=privateSupabase();
  const {data:lead,error}=await db.from('social_leads').select('revision,official_url,stage,published_benefit_id').eq('id',id).maybeSingle();
  if(error||!lead||lead.revision!==revision||lead.stage!=='ready'||lead.published_benefit_id)return fail('Lead changed, is not ready, or was already published. Refresh.',409);
  if(!lead.official_url||!safeLeadUrl(lead.official_url))return fail('An official HTTPS source is required.');
  const r=await db.rpc('publish_researched_lead',{p_lead:id,p_revision:revision,p_actor:actor.id,p_offer:offer});
  if(r.error||!r.data){
    const known=['Lead changed or already published','Offer expired','Duplicate offer','Ambiguous business','Ambiguous location','Location address differs','Invalid location','Official source required'];
    return fail(known.find(v=>r.error?.message.includes(v))??'Database did not confirm publication. Refresh and try again.',409);
  }
  return NextResponse.json({saved:true});
 }catch(e){return fail(e instanceof z.ZodError?'Check '+(e.issues[0]?.path.join(' ')||'offer details')+': '+e.issues[0]?.message:'Unable to publish this lead. Check the fields.');}
}
