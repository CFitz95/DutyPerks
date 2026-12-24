import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy policy | Leavebound",
  description: "How Leavebound handles search, trip, feedback and website data.",
};

export default function PrivacyPage() {
  return <main>
    <h1>Privacy policy</h1>
    <p>Last updated December 24, 2026. This policy covers the Leavebound website and its public travel and military-offer app (formerly DutyPerks).</p>
    <section><h2>What we collect and why</h2>
      <p>You can browse offers and plan a trip without creating a customer account. We do not ask for your military ID, service documents, payment details, or precise device location to browse offers.</p>
      <p>When you search, the city or ZIP you enter, selected eligibility category and offer category are sent to our service to return matching offers. Do not put private addresses, identification numbers or other sensitive information in search fields.</p>
      <p>Your saved trip, offer copies and personal trip notes are stored locally in your browser or app. They do not sync to a Leavebound account. If you choose to open directions, a provider link or another website, relevant destination information may be sent to that external service.</p>
      <p>On our feedback and support website, we collect the message and area you select, and any rating or email address you choose to provide. We use that information to answer requests, fix problems and improve Leavebound. Our feedback form uses a keyed hash derived from the network address to limit spam; it does not save the raw address in the feedback database.</p>
      <p>To deliver and protect the service, our hosting and database providers may process technical request information (such as IP address, timestamps, browser or device details, and requested URL) in operational logs. We do not intentionally record search filters in our application error logs.</p>
    </section>
    <section><h2>Analytics and advertising</h2>
      <p>When enabled, the public website uses Vercel Web Analytics to measure aggregate traffic, referrals and device information. Our integration excludes private administrative pages and removes query parameters and fragments from page URLs; it also respects browser Do Not Track. No advertising or cross-app tracking SDK is part of the current public app. We do not sell personal information or use it for targeted advertising.</p>
    </section>
    <section><h2>Service providers and external links</h2>
      <p>Our hosting provider <a href="https://vercel.com/legal/privacy-policy" rel="noreferrer">Vercel</a> and database provider <a href="https://supabase.com/privacy" rel="noreferrer">Supabase</a> process information to operate and secure our service. We use providers for those purposes and expect them to protect the information they handle. Provider sites, maps, booking services and payment services you open have their own privacy policies. Leavebound does not process bookings or payments.</p>
    </section>
    <section><h2>Retention, deletion and choices</h2>
      <p>Local trip information stays on your device until you remove it, clear the app or browser&apos;s local data, or uninstall the app. Leavebound cannot recover a deleted local trip. To stop sending search data, stop using online search. You can decline to provide an optional email or rating. Website analytics can be avoided through Do Not Track where supported.</p>
      <p>We retain feedback to resolve issues and improve the service; feedback records currently have no automatic expiration. Request removal through the support form below. Spam-counter records are eligible for cleanup after two days, when qualifying feedback is processed. Our service providers maintain their own operational log and backup retention schedules, and residual backups may persist until those schedules expire.</p>
      <p>To ask about your information, withdraw optional consent, correct or request deletion of information you submitted, use our <Link href="/feedback">support and feedback form</Link> and select “Something didn’t work” or “An idea or missing offer.” Include enough context for us to identify the submission. We may ask you to confirm your request and may need to preserve information for security or legal obligations. Please never submit military ID documents or passwords.</p>
    </section>
    <section><h2>Changes and contact</h2>
      <p>We will update this page when our data practices change. For questions, use the <Link href="/feedback">Leavebound support form</Link>.</p>
    </section>
  </main>;
}
