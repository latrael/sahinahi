import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import { Header, Logo } from "@/components/header";
import { CERTIFIED_RULE } from "@/lib/scores";
import "./globals.css";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600", "700", "800", "900"] });

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { default: "SahiNahi: Indian films and shows, rated", template: "%s · SahiNahi" },
  description: "Sahi or Nahi? Critic and audience scores for Indian films and OTT series.",
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <footer className="footer">
          <div className="wrap footer-inner">
            <div>
              <Logo />
              <div style={{ marginTop: 8 }}>Sahi means fresh. Nahi means rotten.</div>
            </div>
            <div style={{ maxWidth: 460 }}>
              Certified Sahi: {CERTIFIED_RULE.critic}%+ from at least {CERTIFIED_RULE.minCritics} critics and{" "}
              {CERTIFIED_RULE.audience}%+ from the audience.
              <br />
              Critic reviews are sample data. Posters via Wikipedia.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
