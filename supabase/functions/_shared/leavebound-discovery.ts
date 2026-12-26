// Shadow discovery prototype. No database writes or publication.
export const queries = [
 "site:hilton.com military government rate",
 "site:marriott.com military discount",
 "site:seaworld.com waves of honor military",
 "site:visitsealife.com military tickets Orlando",
 "site:nps.gov military free pass",
 "site:outback.com military discount",
 "site:lowes.com military discount",
 "site:amtrak.com military discount"
] as const;
export async function discover(queryIndex:number, apiKey:string, request:typeof fetch=fetch) {
 if (!Number.isInteger(queryIndex)||queryIndex<0||queryIndex>=queries.length) throw new Error("Invalid query index");
 if (!apiKey) throw new Error("Missing search credential");
 const url=new URL("https://api.search.brave.com/res/v1/web/search");
 url.searchParams.set("q",queries[queryIndex]);
 url.searchParams.set("count","10");
 const response=await request(url,{headers:{"X-Subscription-Token":apiKey,Accept:"application/json"},redirect:"error",signal:AbortSignal.timeout(10000)});
 if(!response.ok) throw new Error("Search provider status "+response.status);
 const data=await response.json();
 const results=Array.isArray(data.web?.results)?data.web.results:[];
 return results.slice(0,10).flatMap((r:Record<string,unknown>)=>{
 if(typeof r.url!=="string"||typeof r.title!=="string")return [];
 try{const u=new URL(r.url);if(u.protocol!=="https:"||u.username||u.password)return [];u.hash="";return [{url:u.href,title:r.title.slice(0,300),snippet:typeof r.description==="string"?r.description.slice(0,1000):"",status:"unverified" as const}];}catch{return [];}
 });
}
