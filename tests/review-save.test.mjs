import test from "node:test";
import assert from "node:assert/strict";
import { makeDraftForm, requireSaved } from "../lib/review-save-core.mjs";
const item={id:"candidate",fingerprint:"snapshot",draft:{title:"Offer",description:"A real discount",requirements:"Valid ID",category:"attraction",starts_at:null,expires_at:null,normal_price:30,military_price:20,eligibility:["active_duty","veteran"]}};
test("prepared reviews require individual, explicit confirmation",()=>{
 assert.throws(()=>makeDraftForm(item,false));
 assert.throws(()=>makeDraftForm(item,undefined));
 const form=makeDraftForm(item,true);
 assert.equal(form.get("candidate"),"candidate");
 assert.equal(form.get("expectedFingerprint"),"snapshot");
 assert.equal(form.get("confirm"),"on");
 assert.equal(form.get("newOffer"),"on");
 assert.equal(form.get("action"),"approve");
 assert.deepEqual(form.getAll("eligibility"),["active_duty","veteran"]);
 assert.equal(form.get("noExpiry"),"on");
 assert.equal(form.get("militaryPrice"),"20");
});
test("a dated offer does not falsely assert no expiry",()=>{
 const form=makeDraftForm({...item,draft:{...item.draft,expires_at:"2027-01-01"}},true);
 assert.equal(form.get("expiresAt"),"2027-01-01");
 assert.equal(form.has("noExpiry"),false);
});
test("only explicit successful server responses count as saved",async()=>{
 await requireSaved(Response.json({saved:true}));
 await assert.rejects(requireSaved(Response.json({saved:false,message:"Review is closed"},{status:409})),/Review is closed/);
 await assert.rejects(requireSaved(Response.json({saved:true},{status:500})));
 await assert.rejects(requireSaved(Response.json({})));
 await assert.rejects(requireSaved(new Response("<html>Sign in</html>")));
 await assert.rejects(requireSaved({redirected:true}),/session/);
});
