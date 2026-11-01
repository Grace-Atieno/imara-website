import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "./site-nav";
import "./globals.css";

export const dynamic = "force-dynamic";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "Imara Creatives | Web design for Kenyan businesses and communities",
    template: "%s | Imara Creatives",
  },
  description:
    "Imara Creatives designs and builds clean, responsive websites for individuals, organizations, businesses and communities.",
  openGraph: {
    type: "website",
    siteName: "Imara Creatives",
    title: "Imara Creatives | Web design for Kenyan businesses and communities",
    description:
      "Clean, responsive websites for individuals, organizations, businesses and communities.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="band" aria-hidden="true" />
        <header>
          <Link className="brand" href="/">
            Imara Creatives
          </Link>
          <SiteNav />
        </header>
        {children}
        <footer className="mt-auto">
          <p>
            &copy; {new Date().getFullYear()} Imara Creatives. Website by Grace Atieno Paullette.
            All rights reserved.
          </p>
        </footer>
      </body>
    </html>
  );
}
