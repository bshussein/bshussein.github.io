import type { Metadata } from "next";
import "./globals.css";

const title = "Bander Hussein | Data Engineer & Analyst";
const description = "Data engineering, analytics, and BI portfolio featuring SQL, Python, Tableau, healthcare data, predictive modeling, and decision-ready dashboards.";

export const metadata: Metadata = {
  metadataBase: new URL("https://bshussein.github.io"),
  title,
  description,
  icons: { icon: "/bander-hussein.jpg", shortcut: "/bander-hussein.jpg", apple: "/bander-hussein.jpg" },
  openGraph: { title, description, type: "website", url: "/", images: [{ url: "/og.png", width: 1536, height: 1024, alt: "Bander Hussein — Data Engineer & Analyst" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
