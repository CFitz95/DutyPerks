import React from "react";
import Link from "next/link";
import type { Metadata, Viewport } from "next";
import AppSetup from "./components/AppSetup";
import MainNav from "./components/MainNav";
import PublicAnalytics from "./components/PublicAnalytics";
import "./globals.css";

export const metadata: Metadata = {
  title: "Leavebound",
  description: "Discover verified military benefits, travel savings and everyday adventures.",
  applicationName: "Leavebound",
  appleWebApp: {capable:true,title:"Leavebound",statusBarStyle:"default"},
  icons: {icon:"/app-icon/32?v=1",apple:"/app-icon/180?v=1"},
};
export const viewport: Viewport = {width:"device-width",initialScale:1,themeColor:"#102c3c"};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppSetup>
        <a className="skip-link" href="#page-content">Skip to content</a>
        <div className="site-shell">
          <header className="site-header"><Link className="brand" href="/">leavebound.</Link>
            <MainNav />
          </header>
          <div id="page-content">{children}</div>
          <footer className="site-footer"><p>Leavebound beta · Confirm eligibility and terms with the provider before booking.</p><Link href="/feedback">Feedback and privacy</Link></footer>
        </div>
        </AppSetup>
        {process.env.VERCEL_ENV === "production" && process.env.DUTYPERKS_ANALYTICS_ENABLED === "true" && <PublicAnalytics />}
      </body>
    </html>
  );
}
