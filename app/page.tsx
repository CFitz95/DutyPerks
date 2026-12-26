import Link from "next/link";

const categories = [
  ["hotel","🏨","Stays"],["food","🍴","Dining"],["attraction","🎡","Attractions"],
  ["tour","🧭","Tours"],["shopping","🛍️","Shopping"],["entertainment","🎟️","Entertainment"],
  ["fitness","🌿","Wellness"],["automotive","🚗","Road trips"]
] as const;

export default function Home() {
  return (
    <main className="lb-home">
      <section className="lb-hero">
        <p className="lb-kicker">YOUR NEXT ADVENTURE STARTS HERE</p>
        <h1>Leave for less.<br/>Live a little more.</h1>
        <p>Discover verified military benefits, everyday savings and unforgettable experiences.</p>
        <form action="/explore" method="get" className="lb-search">
          <label htmlFor="home-location">Where to next?</label>
          <div><input id="home-location" name="location" maxLength={120} placeholder="City, area or ZIP"/><button type="submit">Explore</button></div>
        </form>
        <Link href="/explore" className="lb-hero-link">Browse all verified offers →</Link>
      </section>
      <section className="lb-section">
        <p className="eyebrow">Make it yours</p><h2>Find your kind of adventure</h2>
        <div className="lb-categories">{categories.map(([key,emoji,label])=><Link key={key} href={"/explore?category="+key}><span aria-hidden="true">{emoji}</span><strong>{label}</strong></Link>)}</div>
      </section>
      <section className="lb-section">
        <p className="eyebrow">Explore destinations</p><h2>Find your next escape</h2>
        <div className="lb-destinations">
          <Link className="lb-destination lb-coast" href="/explore?location=San%20Diego"><span aria-hidden="true">☀️</span><h3>San Diego</h3><p>Coastal adventures & local favorites</p><strong>Explore →</strong></Link>
          <Link className="lb-destination lb-island" href="/explore?location=Whidbey%20Island"><span aria-hidden="true">🌲</span><h3>Whidbey Island</h3><p>Island escapes & local discoveries</p><strong>Explore →</strong></Link>
          <Link className="lb-destination lb-cruise" href="/cruises"><span aria-hidden="true">🌊</span><h3>Set sail</h3><p>Discover military cruise programs</p><strong>Explore →</strong></Link>
        </div>
      </section>
      <section className="lb-trip"><div><p className="lb-kicker">MAKE YOUR LEAVE COUNT</p><h2>One trip. More possibilities.</h2><p>Save offers, arrange them by day and open directions. Your itinerary stays on your device.</p></div><Link className="button-link" href="/plan">Plan my trip →</Link></section>
      <section className="lb-section lb-community"><h2>You've earned the benefits. We'll help you find them.</h2><p>Built for the military community. Help shape Leavebound as we grow.</p><div className="actions"><Link className="button-link" href="/feedback">Share feedback</Link><Link className="button-link secondary" href="/install">Add to your phone</Link></div></section>
    </main>
  );
}
