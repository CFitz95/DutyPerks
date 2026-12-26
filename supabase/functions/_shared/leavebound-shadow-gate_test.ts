import { assess, required, type EvidenceChecks } from "./leavebound-shadow-gate.ts";
const now=new Date("2026-12-26T12:00:00Z");
const all=Object.fromEntries(required.map(k=>[k,"pass"])) as EvidenceChecks;
function check(input:Partial<EvidenceChecks>,expiry:string|null,expected:string){const r=assess(input,expiry,now);if(r.decision!==expected||r.publication!==false)throw new Error(JSON.stringify(r));}
Deno.test("all checks pass only in shadow",()=>check(all,null,"shadow_pass"));
for(const key of required){
 Deno.test(key+" fail",()=>check({...all,[key]:"fail"},null,"reject"));
 Deno.test(key+" uncertain",()=>check({...all,[key]:"uncertain"},null,"review"));
 Deno.test(key+" missing",()=>{const c:Partial<EvidenceChecks>={...all};delete c[key];check(c,null,"review");});
}
Deno.test("expired",()=>check(all,"2026-12-25","reject"));
Deno.test("invalid calendar date",()=>check(all,"2026-02-30","review"));
Deno.test("today",()=>check(all,"2026-12-26","shadow_pass"));
Deno.test("future",()=>check(all,"2027-01-01","shadow_pass"));
Deno.test("empty",()=>check({},null,"review"));
Deno.test("malformed date",()=>check(all,"tomorrow","review"));
