import test from 'node:test';
import assert from 'node:assert/strict';
import {prepareLead} from '../lib/lead-review.mjs';
const base={business_name:'Museum',offer_summary:'Military admission available.',eligibility_notes:'Ask museum for details.',redemption_notes:'At ticket window.'};
test('unstructured leads never infer eligibility, expiry, or price',()=>{
 const d=prepareLead(base);assert.deepEqual(d.eligibility,[]);assert.equal(d.noExpiry,false);assert.equal(d.militaryPrice,'');assert.equal(d.category,'');assert.equal(d.address,'');assert.match(d.description,/ticket window/);
});
test('structured research draft preserves zero and filters invalid values',()=>{
 const d=prepareLead({...base,review_draft:{title:'Free admission',category:'attraction',eligibility:['active_duty','fake','active_duty'],militaryPrice:0,normalPrice:-4,expiresAt:'2027-09-06',noExpiry:true}});
 assert.deepEqual(d.eligibility,['active_duty']);assert.equal(d.militaryPrice,'0');assert.equal(d.normalPrice,'');assert.equal(d.noExpiry,false);assert.equal(d.title,'Free admission');
});
