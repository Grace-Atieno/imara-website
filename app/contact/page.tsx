import type { Metadata } from "next";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Imara Creatives about a website project.",
};

export default function ContactPage() {
  return (
    <main id="main">
      <h1>Contact us</h1>
      <p>If you have questions, comments or inquiries, please reach out using the form below.</p>
      <ContactForm />
      <h2>Other ways to reach us</h2>
      <ul>
        <li>
          <strong>Email:</strong> <a href="mailto:imaragirls@gmail.com">imaragirls@gmail.com</a>
        </li>
        <li>
          <strong>Phone:</strong> <a href="tel:+254786983253">+254&nbsp;786&nbsp;983&nbsp;253</a>
        </li>
        <li>
          <strong>Instagram:</strong> @imaragirls
        </li>
      </ul>
    </main>
  );
}
