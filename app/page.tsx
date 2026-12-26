import Link from "next/link";

const categories = [
  ["hotel","Stays"],["food","Dining"],["attraction","Attractions"],
  ["tour","Tours"],["shopping","Shopping"],["entertainment","Entertainment"],
  ["fitness","Wellness"],["automotive","Road trips"]
] as const;

const categoryPaths = {
hotel:"M3 19V5m0 10h18v4M3 10h7v5m0-5h7a4 4 0 0 1 4 4v1",
food:"M5 3v7a3 3 0 0 0 6 0V3M8 3v18M19 3c-4 3-4 9 0 9v9M19 3v9",
attraction:"M12 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 0v16M4 11h16M6 5l12 12M18 5 6 17M9 19l-2 3m8-3 2 3",
tour:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm4 5-2 6-6 2 2-6 6-2Z",
shopping:"M4 8h16l1 13H3L4 8Zm4 0V6a4 4 0 0 1 8 0v2",
entertainment:"M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4V6Zm12 0v12",
fitness:"M3 12h4l3-7 4 14 3-7h4",
automotive:"M4 16V9l3-5h10l3 5v7M4 10h16M4 16h16M6 16v3m12-3v3M7 13h2m6 0h2"
} as const;

export default function Home() {
  return (
    <main className="lb-home">
      <section className="lb-hero">
        <p className="lb-kicker">EXCEPTIONAL EXPERIENCES. EARNED.</p>
        <h1>The world awaits.</h1>
        <p>Premium experiences. Verified benefits. Always free.</p>
        <form action="/explore" method="get" className="lb-search">
          <label htmlFor="home-location">Where to next?</label>
          <div><input id="home-location" name="location" maxLength={120} placeholder="City, area or ZIP"/><button type="submit">Explore</button></div>
        </form>
        <Link href="/explore" className="lb-hero-link">Browse all verified offers →</Link>
      </section>
      <section className="lb-section lb-promise" aria-label="The Leavebound promise">
        <p className="eyebrow">The Leavebound promise</p><h2>Earned by you. Always free.</h2>
        <div className="card-grid"><article className="card"><h3>Free access</h3><p>No subscription or membership fee to discover your military benefits.</p></article><article className="card"><h3>Transparent verification</h3><p>See when each verified benefit was checked and follow its official source for current terms.</p></article><article className="card"><h3>Exceptional experiences</h3><p>Discover everyday savings and memorable escapes, whatever your budget.</p></article></div>
      </section>
      <section className="lb-section">
        <p className="eyebrow">The art of discovery</p><h2>Explore your interests</h2>
        <div className="lb-categories">{categories.map(([key,label])=><Link key={key} href={"/explore?category="+key}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d={categoryPaths[key]} strokeLinecap="round" strokeLinejoin="round"/></svg><strong>{label}</strong></Link>)}</div>
      </section>
      <section className="lb-section">
        <p className="eyebrow">The Leavebound collection</p><h2>Somewhere extraordinary.</h2>
        <div className="lb-destinations">
          <Link className="lb-destination lb-coast" href="/explore?location=San%20Diego"><span className="lb-destination-index" aria-hidden="true">01 / COASTAL</span><h3>San Diego</h3><p>Coastal adventures & local favorites</p><strong>Explore →</strong></Link>
          <Link className="lb-destination lb-island" href="/explore?location=Whidbey%20Island"><span className="lb-destination-index" aria-hidden="true">02 / ISLAND</span><h3>Whidbey Island</h3><p>Island escapes & local discoveries</p><strong>Explore →</strong></Link>
          <Link className="lb-destination lb-cruise" href="/cruises"><span className="lb-destination-index" aria-hidden="true">03 / AT SEA</span><h3>Set sail</h3><p>Discover military cruise programs</p><strong>Explore →</strong></Link>
        </div>
      </section>
      <section className="lb-trip"><div><p className="lb-kicker">MAKE YOUR LEAVE COUNT</p><h2>Your leave. Your way.</h2><p>Save offers, arrange them by day and open directions. Your itinerary stays on your device.</p></div><Link className="button-link" href="/plan">Plan my trip →</Link></section>
      <section className="lb-section lb-community"><h2>You&apos;ve earned the benefits. We&apos;ll help you find them.</h2><p>Built for the military community. Help shape Leavebound as we grow.</p><div className="actions"><Link className="button-link" href="/feedback">Share feedback</Link><Link className="button-link secondary" href="/install">Add to your phone</Link></div></section>
    </main>
  );
}
