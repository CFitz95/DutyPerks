-- Additive migration. Private research draft and explicit, transactional admin publication.
alter table public.social_leads add column if not exists review_draft jsonb;
alter table public.social_leads add column if not exists published_benefit_id uuid references public.benefits(id) on delete restrict;
alter table public.social_leads add column if not exists published_at timestamptz;
create unique index if not exists social_leads_published_benefit on public.social_leads(published_benefit_id) where published_benefit_id is not null;
create or replace function public.publish_researched_lead(p_lead uuid,p_revision uuid,p_actor uuid,p_offer jsonb)
returns uuid language plpgsql security invoker set search_path='' as $$
declare l public.social_leads; biz uuid; loc uuid; benefit uuid; matches int;
 v_name text:=btrim(p_offer->>'businessName'); addr text:=btrim(p_offer->>'address'); v_city text:=btrim(p_offer->>'city');
 st text:=upper(btrim(p_offer->>'state')); zip text:=btrim(p_offer->>'postalCode');
 start_date date:=nullif(p_offer->>'startsAt','')::date; end_date date:=nullif(p_offer->>'expiresAt','')::date;
 normal numeric:=nullif(p_offer->>'normalPrice','')::numeric; military numeric:=nullif(p_offer->>'militaryPrice','')::numeric;
begin
 if p_actor is null or p_actor='00000000-0000-0000-0000-000000000000' or p_offer->>'confirm' is distinct from 'true' or p_offer->>'distinct' is distinct from 'true' then raise exception 'Human review required'; end if;
 select * into l from public.social_leads where id=p_lead for update;
 if not found or l.revision<>p_revision or l.stage<>'ready' or l.published_benefit_id is not null then raise exception 'Lead changed or already published'; end if;
 if l.official_url is null or l.official_url !~ '^https://[^[:space:]]+$' then raise exception 'Official source required'; end if;
 if coalesce(length(v_name),0) not between 2 and 160 or coalesce(length(addr),0) not between 5 and 200 or coalesce(length(v_city),0) not between 2 and 100
  or st is null or st !~ '^[A-Z]{2}$' or zip is null or zip !~ '^[0-9]{5}(-[0-9]{4})?$' then raise exception 'Invalid location'; end if;
 if coalesce(length(btrim(p_offer->>'title')),0) not between 3 and 200
  or coalesce(length(btrim(p_offer->>'description')),0) not between 10 and 3000
  or coalesce(length(btrim(p_offer->>'requirements')),0) not between 5 and 3000
  or coalesce(p_offer->>'category','') <> all(array['food','hotel','attraction','tour','entertainment','shopping','automotive','fitness','education','financial']) then raise exception 'Invalid offer'; end if;
 if jsonb_typeof(p_offer->'eligibility') is distinct from 'array' then raise exception 'Eligibility required'; end if;
 if jsonb_array_length(p_offer->'eligibility') not between 1 and 5 or exists(select 1 from jsonb_array_elements_text(p_offer->'eligibility') as x(v) where v is null or v<>all(array['active_duty','reserve_guard','veteran','retired','family'])) then raise exception 'Invalid eligibility'; end if;
 if (p_offer->>'noExpiry' is distinct from 'true' and end_date is null) or (p_offer->>'noExpiry'='true' and end_date is not null) then raise exception 'Expiry decision required'; end if;
 if end_date<current_date then raise exception 'Offer expired'; end if;
 if start_date>end_date or normal<0 or normal>9999999 or military<0 or military>9999999 then raise exception 'Invalid dates or prices'; end if;
 -- Serialize concurrent lead publications for the same normalized business.
 perform pg_advisory_xact_lock(hashtextextended(lower(v_name),0));
 select count(*) into matches from public.businesses b where lower(btrim(b.name))=lower(v_name);
 if matches>1 then raise exception 'Ambiguous business'; end if;
 if matches=1 then select id into biz from public.businesses b where lower(btrim(b.name))=lower(v_name);
 else insert into public.businesses(name,website) values(v_name,l.official_url) returning id into biz; end if;
 select count(*) into matches from public.locations x where x.business_id=biz and lower(btrim(x.address))=lower(addr) and lower(btrim(x.city))=lower(v_city) and upper(x.state)=st;
 if matches>1 then raise exception 'Ambiguous location'; end if;
 if matches=1 then
   select x.id into loc from public.locations x where x.business_id=biz and lower(btrim(x.address))=lower(addr) and lower(btrim(x.city))=lower(v_city) and upper(x.state)=st;
 elsif exists(select 1 from public.locations x where x.business_id=biz and lower(btrim(x.city))=lower(v_city) and upper(x.state)=st) then
   raise exception 'Location address differs: use the exact existing address or request destination setup';
 else
   insert into public.locations(business_id,name,address,city,state,postal_code,country) values(biz,v_name,addr,v_city,st,zip,'US') returning id into loc;
 end if;
 if exists(select 1 from public.benefits b where b.business_id=biz and b.location_id=loc and lower(btrim(b.title))=lower(btrim(p_offer->>'title'))) then raise exception 'Duplicate offer'; end if;
 insert into public.benefits(business_id,location_id,title,description,requirements,category,status,starts_at,expires_at,normal_price,military_price)
 values(biz,loc,p_offer->>'title',p_offer->>'description',p_offer->>'requirements',p_offer->>'category','verified',start_date,end_date,normal,military) returning id into benefit;
 insert into public.benefit_eligibility(benefit_id,status) select distinct benefit,value::public.military_status from jsonb_array_elements_text(p_offer->'eligibility');
 insert into public.benefit_verifications(benefit_id,source_url,source_name,verification_method,verified_at,next_review_at,notes)
 values(benefit,l.official_url,'Official business source','human_review',now(),now()+interval '30 days','Private lead '||l.id||'; reviewer '||p_actor);
 update public.social_leads set published_benefit_id=benefit,published_at=now(),revision=gen_random_uuid(),updated_by=p_actor,updated_at=now() where id=p_lead;
 return benefit;
end $$;
revoke all on function public.publish_researched_lead(uuid,uuid,uuid,jsonb) from public,anon,authenticated;
grant execute on function public.publish_researched_lead(uuid,uuid,uuid,jsonb) to service_role;
notify pgrst,'reload schema';
