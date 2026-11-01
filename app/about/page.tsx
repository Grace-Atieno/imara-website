import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "About Imara Creatives, our founder and our mission.",
};

export default function AboutPage() {
  return (
    <main id="main">
      <h1>About us</h1>
      <h2>About the founder</h2>
      <p>
        Imara Creatives was founded by Grace Atieno Paullette, a computer science student at Mount
        Kenya University.
      </p>
      <p>
        She is a web developer and an cybersecurity engineer and a cloud security expert ,
        passionate about turning ideas into impactful projects. <Link href="/cv">Read her CV</Link>.
      </p>
      <h2>Our mission</h2>
      <p>
        Our mission is to provide high-quality web design and development services that help
        individuals, organizations, businesses and communities establish a strong online presence.
      </p>
      <p>
        We are committed to delivering exceptional customer service and building long-term
        relationships with our clients.
      </p>
      <p>
        Explore our <Link href="/prices">web design and maintenance prices</Link>, with tailored
        packages to fit your needs and budget.
      </p>
    </main>
  );
}
