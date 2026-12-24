import type { ReviewDraft } from "./ReviewForm";

// Prepared review drafts are not published or confirmed. Only prefill for the exact researched snapshot.
const drafts: Record<string, ReviewDraft & { fingerprint: string }> = {
  "21f5de3b-10a6-41f7-a1e6-e08062e2e2e5": {
    "fingerprint": "4ab2403f8fd79d54d832ee006d1e9ec6cd41da5077e9df066e30865edc07c8a0",
    "title": "10% off aquarium admission",
    "description": "Save 10% on admission with code MILITARY at checkout.",
    "requirements": "Active, reserve, retired and veteran service members. Present current U.S. military ID at entry. Cannot combine discounts. Guard is not separately specified.",
    "category": "attraction",
    "eligibility": [
      "active_duty",
      "reserve_guard",
      "retired",
      "veteran"
    ],
    "starts_at": null,
    "expires_at": null,
    "normal_price": null,
    "military_price": null
  },
  "756b5b08-4307-49dd-916c-54ed73492239": {
    "fingerprint": "5cc37204c56b38aef30f15c8265087edce87406c96a19a1fe10499dc7f40615a",
    "title": "$20 military admission",
    "description": "Active-duty and veteran admission is $20, compared with $30 adult general admission.",
    "requirements": "Valid military ID required. One-day admission; check museum opening schedule.",
    "category": "attraction",
    "eligibility": [
      "active_duty",
      "veteran"
    ],
    "starts_at": null,
    "expires_at": null,
    "normal_price": 30,
    "military_price": 20
  },
  "481760fb-a503-4ea8-86ba-c25edded9605": {
    "fingerprint": "bedfc91eb227f71380056386b1af0cb265e773dc813015757e1b4a524a5d5708",
    "title": "15% military lodging savings",
    "description": "Active and retired military members receive 15% off eligible stays.",
    "requirements": "Military eligibility must be confirmed with the hotel. Blackouts and restrictions may apply; family-only bookings not confirmed.",
    "category": "hotel",
    "eligibility": [
      "active_duty",
      "retired"
    ],
    "starts_at": null,
    "expires_at": null,
    "normal_price": null,
    "military_price": null
  },
  "fe0e1cf4-79e6-4b35-9984-3ee6f4b50f59": {
    "fingerprint": "319fc72b623d95917e1726c17d41d2ef604bcae786333d9bf8989197b92a56d0",
    "title": "10% off daily military admission",
    "description": "Active-duty military and their families receive 10% off admission daily.",
    "requirements": "Present military ID; separate monthly offers are not included in this listing.",
    "category": "attraction",
    "eligibility": [
      "active_duty",
      "family"
    ],
    "starts_at": null,
    "expires_at": null,
    "normal_price": null,
    "military_price": null
  },
  "da98cf60-0c74-42d9-8e3d-1a8d93025276": {
    "fingerprint": "c8cf2ae81db0fa0822517b9bd7241333091f79bfd978a01406bc834fe541dab5",
    "title": "15% off military leisure stays",
    "description": "Save 15% on the best available rate on eligible leisure dates. Request plan code MLTRY when booking by phone.",
    "requirements": "Current valid U.S. or Canadian military ID at check-in; active, reserve and retired service members and eligible spouses/families. Single/double occupancy. Not official government or military travel. Availability, blackout dates, taxes and fees apply. Veteran eligibility outside the stated ID terms is not assumed.",
    "category": "hotel",
    "eligibility": [
      "active_duty",
      "reserve_guard",
      "retired",
      "family"
    ],
    "starts_at": null,
    "expires_at": null,
    "normal_price": null,
    "military_price": null
  },
  "0fbdec07-f950-411a-ad2b-c0c4bc1a4859": {
    "fingerprint": "eb9d62687dd90518fb456cc981ca93f39190361fdb24b53f5e666d9fc275d4f2",
    "title": "$14 active military admission",
    "description": "Active military admission costs $14, compared with $16 general admission.",
    "requirements": "Active-duty military; select the active military ticket. Confirm required identification with the venue.",
    "category": "attraction",
    "eligibility": [
      "active_duty"
    ],
    "starts_at": null,
    "expires_at": null,
    "normal_price": 16,
    "military_price": 14
  },
  "f34277ea-1a11-47ae-9740-84da1be884e5": {
    "fingerprint": "1f3ddc960480eac67383a79dadeb5d3de34d945dc5333e07f05ed49b4f715aaf",
    "title": "Military discount on LEGOLAND tickets",
    "description": "Military savings on eligible one-day and two-day resort tickets. Prices vary; buy online or through a military base ticket office.",
    "requirements": "Active-duty service members, retirees, veterans, spouses and dependents. Annual passes excluded. Hotel offer is separate.",
    "category": "attraction",
    "eligibility": [
      "active_duty",
      "retired",
      "veteran",
      "family"
    ],
    "starts_at": null,
    "expires_at": null,
    "normal_price": null,
    "military_price": null
  },
  "8c50f574-0fc6-4d81-8cec-47d2e0240ca8": {
    "fingerprint": "1748f82f0b4a8b998ff44f641c9739a758c6b56d51f33962690d14ee291855ee",
    "title": "Up to 15% off military stays",
    "description": "Up to 15% off eligible flexible lodging rates and $20 self-parking.",
    "requirements": "Active duty and veterans with valid ID at check-in. Rates depend on dates and availability; resort fees and restrictions may apply.",
    "category": "hotel",
    "eligibility": [
      "active_duty",
      "veteran"
    ],
    "starts_at": null,
    "expires_at": null,
    "normal_price": null,
    "military_price": null
  },
  "f03fbf1e-7361-4623-91b2-30955d0b89b4": {
    "fingerprint": "ffa75b6c6c05f8442fc114ea02b5756b81c86bb5d01269781c812c8bc3ce17b8",
    "title": "Free fourth-Tuesday military admission",
    "description": "Free general admission on the fourth Tuesday for active military and dependents.",
    "requirements": "Active military and dependents; bring military/dependent ID. California Tower tours are separate. Check museum schedule.",
    "category": "attraction",
    "eligibility": [
      "active_duty",
      "family"
    ],
    "starts_at": null,
    "expires_at": null,
    "normal_price": null,
    "military_price": null
  },
  "19d0f8c5-06d5-406f-b64b-67dab1a80e82": {
    "fingerprint": "af9efa658a3b6f4752425ff4adceb6b37402d526b1c03b56800b0d6ed30094e6",
    "title": "$13 veteran admission",
    "description": "Veterans pay $13 rather than the $15 adult admission price.",
    "requirements": "Veteran admission; confirm ID requirements with the museum. Seasonal Blue Star offer is separate.",
    "category": "attraction",
    "eligibility": [
      "veteran"
    ],
    "starts_at": null,
    "expires_at": null,
    "normal_price": 15,
    "military_price": 13
  },
  "69c0129c-660c-480c-80f7-68e72769ddc5": {
    "fingerprint": "ec98adeba96fe296a39f3cf74d4af95939e0e8574779e359d6127cad3a220570",
    "title": "15% off Military Mondays",
    "description": "Receive 15% off on Mondays at the Mira Mesa restaurant.",
    "requirements": "Military ID required; excludes holidays. Other military groups not independently confirmed.",
    "category": "food",
    "eligibility": [
      "active_duty"
    ],
    "starts_at": null,
    "expires_at": null,
    "normal_price": null,
    "military_price": null
  },
  "a74288dc-f4b9-41e1-9a99-f69165a0d3c7": {
    "fingerprint": "7ee8946eceaf943ea05e8ba8e9b9472dc9940b0ecdd145d193bd6cfcb36dfbe0",
    "title": "10% off daily military dining",
    "description": "10% off daily for eligible military customers and family members.",
    "requirements": "Show valid military or family ID. Cannot combine offers. Orange Avenue location only.",
    "category": "food",
    "eligibility": [
      "active_duty",
      "family"
    ],
    "starts_at": null,
    "expires_at": null,
    "normal_price": null,
    "military_price": null
  }
};

export function getReviewDraft(id: string, fingerprint: string | null): ReviewDraft | undefined {
  const draft = drafts[id];
  if (!draft || draft.fingerprint !== fingerprint) return undefined;
  const { fingerprint: _fingerprint, ...fields } = draft;
  return fields;
}
