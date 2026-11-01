import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Prices",
  description:
    "Explore Imara Creatives' website development packages, add-on services, hosting costs and project terms.",
};

const packages = [
  {
    name: "Starter / Landing Page",
    idealFor: "Personal brands, single-product campaigns, and simple portfolios",
    price: "KES 15,000 – 25,000",
    deliverables: [
      "1–3 responsive pages",
      "Contact form and WhatsApp chat button",
      "On-page SEO setup and speed optimization",
      "14 days of post-launch support",
    ],
  },
  {
    name: "Standard Business Site",
    idealFor: "Growing startups, SMEs, and service providers",
    price: "KES 35,000 – 65,000",
    deliverables: [
      "5–10 CMS-enabled pages",
      "Custom branded design and UI layout",
      "Google Analytics and lead capture forms",
      "Blog or news section setup",
      "30 days of post-launch support",
    ],
  },
  {
    name: "E-Commerce Store",
    idealFor: "Online shops and retail brands",
    price: "KES 60,000 – 120,000",
    deliverables: [
      "Product catalog and inventory tools",
      "Automated checkout workflow",
      "M-Pesa (Safaricom Daraja API) and card payment integration",
      "Order tracking and email notifications",
      "45 days of post-launch support",
    ],
  },
  {
    name: "Custom Web Platform / App",
    idealFor: "SaaS startups, custom portals, and complex dashboards",
    price: "KES 120,000 – 300,000+",
    deliverables: [
      "Bespoke stack such as React, Node, Flask, or Supabase",
      "Role-based authentication and database setup",
      "Dynamic dashboard or user portals",
      "Custom API integrations",
    ],
  },
];

const addOns = [
  {
    name: "M-Pesa API Integration",
    description: "Standalone Daraja STK Push setup for existing sites",
    price: "KES 15,000 – 25,000",
  },
  {
    name: "UI/UX Prototype Design",
    description: "Interactive wireframes and high-fidelity Figma mockups",
    price: "KES 10,000 – 25,000",
  },
  {
    name: "Website Performance / SEO Audit",
    description: "Speed optimization, mobile check, and technical SEO overhaul",
    price: "KES 8,000 – 15,000",
  },
  {
    name: "Website Maintenance Retainer",
    description: "Monthly backups, security patches, minor edits, and uptime monitoring",
    price: "KES 5,000 – 12,000 / month",
  },
];

const infrastructureCosts = [
  { item: ".co.ke domain registration", price: "KES 1,000 – 1,500 / year" },
  { item: ".com domain registration", price: "KES 1,800 – 2,500 / year" },
  { item: "Web hosting (shared / VPS)", price: "KES 3,500 – 15,000 / year" },
  { item: "SSL certificate", price: "Free (Let's Encrypt setup included)" },
];

const paymentTerms = [
  "50% deposit before project kickoff.",
  "30% milestone payment upon design and staging approval.",
  "20% final balance before site migration to the live server and source code transfer.",
];

const timelines = [
  { project: "Starter sites", duration: "5–7 business days" },
  { project: "Business sites", duration: "10–18 business days" },
  {
    project: "E-commerce and custom apps",
    duration: "3–6 weeks (allowing for Daraja API review time)",
  },
];

export default function PricesPage() {
  return (
    <main id="main">
      <h1>Web Design &amp; Digital Development Rate Card</h1>
      <p className="lead">
        Flexible packages for businesses, online stores, and custom digital products.
      </p>
      <p>All prices are in Kenyan shillings (KES). Final pricing depends on project scope.</p>

      <section aria-labelledby="packages-heading">
        <h2 id="packages-heading">Website development packages</h2>
        <div className="rate-card-grid">
          {packages.map(({ name, idealFor, price, deliverables }) => (
            <article className="rate-card" key={name}>
              <h3>{name}</h3>
              <p className="rate-card__ideal">
                <strong>Ideal for:</strong> {idealFor}
              </p>
              <p className="rate-card__price">{price}</p>
              <h4>Key deliverables</h4>
              <ul>
                {deliverables.map((deliverable) => (
                  <li key={deliverable}>{deliverable}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="addons-heading">
        <h2 id="addons-heading">Add-ons &amp; standalone services</h2>
        <ul className="rate-list">
          {addOns.map(({ name, description, price }) => (
            <li className="rate-list__item" key={name}>
              <div>
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
              <p className="rate-list__price">{price}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="infrastructure-heading">
        <h2 id="infrastructure-heading">Infrastructure &amp; direct hosting costs</h2>
        <p>These are recurring pass-through costs paid directly by the client.</p>
        <ul className="rate-list">
          {infrastructureCosts.map(({ item, price }) => (
            <li className="rate-list__item" key={item}>
              <h3>{item}</h3>
              <p className="rate-list__price">{price}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="terms-heading">
        <h2 id="terms-heading">Payment &amp; project terms</h2>
        <h3>Payment structure</h3>
        <ol className="rate-terms">
          {paymentTerms.map((term) => (
            <li key={term}>{term}</li>
          ))}
        </ol>
        <h3>Estimated project timelines</h3>
        <ul className="rate-list">
          {timelines.map(({ project, duration }) => (
            <li className="rate-list__item" key={project}>
              <h3>{project}</h3>
              <p className="rate-list__price">{duration}</p>
            </li>
          ))}
        </ul>
      </section>

      <p className="prices-contact">
        Have a project in mind? <Link href="/contact">Get in touch</Link> for a tailored quote.
      </p>
    </main>
  );
}
