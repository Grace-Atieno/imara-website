import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Web design for Kenyan businesses and communities",
};

export default function HomePage() {
  return (
    <main id="main">
      <h1>Websites that are clean, fast, and yours.</h1>
      <p className="lead">
        We build and design clean, responsive websites for individuals, organizations, businesses
        and communities.
      </p>
      <p>Our websites are easy to use, mobile friendly, and aligned with your brand&apos;s purpose.</p>
      <p>We also offer website maintenance to keep your site up to date and secure.</p>
      <p>
        <Link href="/projects">See what we&apos;ve built</Link> or{" "}
        <Link href="/contact">get in touch</Link>.
      </p>
    </main>
  );
}
