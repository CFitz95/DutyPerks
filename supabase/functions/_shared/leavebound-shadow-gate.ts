// Fail-closed shadow gate. This module cannot publish or write to a database.
export type Check = "pass" | "fail" | "uncertain";
export const required = ["officialSource","sourceAccess","currentDiscount","eligibility","redemption","expiry","geographicScope","conflicts","duplicates","retainedEvidence"] as const;
export type EvidenceChecks = Record<typeof required[number],Check>;
export function assess(checks:Partial<EvidenceChecks>, expiresAt:string|null, now:Date=new Date()) {
 const failed=required.filter(k=>checks[k]==="fail");
 const uncertain=required.filter(k=>checks[k]!=="pass"&&checks[k]!=="fail");
 if(expiresAt!==null){
 const date=new Date(expiresAt+"T23:59:59.999Z");
 if(!/^\d{4}-\d{2}-\d{2}$/.test(expiresAt)||!Number.isFinite(date.getTime())||date.toISOString().slice(0,10)!==expiresAt) return {decision:"review",reason:"invalid expiry",publication:false};
 if(date<now)return {decision:"reject",reason:"expired",publication:false};
 }
 return {decision:failed.length?"reject":uncertain.length?"review":"shadow_pass",failed,uncertain,publication:false};
}
