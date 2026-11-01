import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Websites built by Imara Creatives.",
};

export default function ProjectsPage() {
  return (
    <main id="main">
      <h1>Our projects</h1>
      <p>We have built a couple of websites so far. Follow the links to see them.</p>
      <ul>
        <li>
          <a href="https://smart-mama-442o.vercel.app" rel="noopener noreferrer">
            A website for the Smart-mama organisation
          </a>
        </li>
        <li>
          <a href="https://fitness-gym-beryl.vercel.app/" rel="noopener noreferrer">
            Fitness Gym website
          </a>
        </li>
      </ul>
    </main>
  );
}
