import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Grace Atieno | CV",
  description:
    "Curriculum vitae of Grace Atieno, aspiring cybersecurity and cloud security professional, computer science student, and software developer.",
};

const skills = [
  {
    category: "Programming languages",
    items: "Python, JavaScript, TypeScript, C, C++, C#",
  },
  {
    category: "Frontend development",
    items: "Next.js, React.js, React Native, HTML5, CSS3, Tailwind CSS",
  },
  {
    category: "Backend development",
    items: "Node.js, JavaScript and TypeScript, REST API development (learning and application)",
  },
  {
    category: "Cybersecurity & cloud security",
    items:
      "Cybersecurity and cloud security fundamentals (developing), security and identity management, authentication and authorization, access control concepts, secure application development",
  },
  {
    category: "Development tools & platforms",
    items: "Git and GitHub, Visual Studio Code, Google Colab, Jupyter Notebooks, Google Workspace",
  },
];

const projects = [
  {
    name: "Smart Mama – Maternal Health Website",
    details: [
      "Developed a website designed to provide mothers with accessible digital resources and maternal health information.",
      "Focused on accessible navigation, user experience, and responsive web design.",
      "Deployed using GitHub Pages.",
    ],
  },
  {
    name: "Fitness Website",
    details: [
      "Designed and developed a fitness-focused website.",
      "Focused on responsive layouts, user-friendly interfaces, and presenting fitness and wellness content.",
    ],
  },
  {
    name: "MiniTube – Programming Languages Learning Platform",
    details: [
      "Developed a YouTube-inspired interface focused on programming education.",
      "Designed to organize and present programming language learning content.",
      "Focused on frontend development and interactive user experience.",
    ],
  },
  {
    name: "Personal Expense Tracker",
    details: [
      "Developing a web application for tracking personal expenses and managing budgets.",
      "Designed to help users monitor spending and improve financial management.",
    ],
  },
  {
    name: "Hotel Booking Portal",
    details: [
      "Developing a hotel booking platform designed to streamline accommodation discovery and reservations.",
      "Focused on booking workflows, user interfaces, and application functionality.",
    ],
  },
  {
    name: "Security and Identity Management Dashboard",
    details: [
      "Developing a security-focused dashboard for managing digital identities and access.",
      "Exploring identity management, authentication, authorization, and access control concepts.",
      "Focused on improving visibility and management of user access and security operations.",
    ],
  },
];

export default function CvPage() {
  return (
    <main id="main">
      <header className="cv-header">
        <h1>Paullette Grace</h1>
        <p className="lead">
          Aspiring Cybersecurity &amp; Cloud Security Professional | Computer Science Student |
          Software Developer
        </p>
        <ul className="cv-meta">
          <li>Thika, Kenya</li>
          <li>
            <strong>Phone:</strong> <a href="tel:+254743259704">0743 259 704</a>
          </li>
          <li>
            <strong>Email:</strong>{" "}
            <a href="mailto:grcpaullette@gmail.com">grcpaullette@gmail.com</a>
          </li>
          <li>
            <strong>LinkedIn:</strong>{" "}
            <a
              href="https://www.linkedin.com/in/paullette-grace-0434ab367"
              rel="noopener noreferrer"
            >
              paullette-grace
            </a>
          </li>
          <li>
            <strong>GitHub:</strong>{" "}
            <a href="https://github.com/Grace-Atieno" rel="noopener noreferrer">
              Grace-Atieno
            </a>
          </li>
        </ul>
      </header>

      <section aria-labelledby="profile-heading">
        <h2 id="profile-heading">Professional profile</h2>
        <p>
          Aspiring Cybersecurity and Cloud Security Professional pursuing a Bachelor of Science in
          Computer Science at Mount Kenya University. Passionate about cybersecurity, cloud
          infrastructure, identity and access management, and secure software development.
        </p>
        <p>
          Equipped with programming experience across Python, JavaScript, C, C++, C#, and modern web
          development technologies. Interested in building secure, scalable, and innovative
          technology solutions that address real-world challenges.
        </p>
        <p>
          Actively expanding knowledge in cybersecurity, cloud security, software engineering, and
          emerging technologies, with a strong interest in identity management, application
          security, and security automation. Founder of Imara Creatives, an initiative focused on
          creativity, digital solutions, and technology-driven innovation.
        </p>
      </section>

      <section aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        <ul>
          <li>
            <strong>Mount Kenya University</strong>
            <br />
            Bachelor of Science in Computer Science — Ongoing
          </li>
          <li>
            <strong>Booker Academy</strong>
            <br />
            Secondary Education
          </li>
          <li>
            <strong>Our Lady of Angels Academy</strong>
            <br />
            Primary Education
          </li>
          <li>
            <strong>E-ten Preparatory School</strong>
            <br />
            Kindergarten Education
          </li>
        </ul>
      </section>

      <section aria-labelledby="skills-heading">
        <h2 id="skills-heading">Technical skills</h2>
        <ul>
          {skills.map(({ category, items }) => (
            <li key={category}>
              <strong>{category}:</strong> {items}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="projects-heading">
        <h2 id="projects-heading">Projects &amp; technical experience</h2>
        <ol className="cv-projects">
          {projects.map(({ name, details }) => (
            <li key={name}>
              <h3>{name}</h3>
              <ul>
                {details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="leadership-heading">
        <h2 id="leadership-heading">Leadership &amp; entrepreneurship</h2>
        <h3>Founder – Imara Creatives</h3>
        <ul>
          <li>Founded Imara Creatives, a creative and technology-driven initiative.</li>
          <li>
            Focused on digital innovation, creative solutions, website development, and empowering
            individuals and businesses through technology.
          </li>
          <li>
            Exploring opportunities to combine software development, digital creativity, and
            emerging technologies.
          </li>
        </ul>
      </section>

      <section aria-labelledby="languages-heading">
        <h2 id="languages-heading">Languages</h2>
        <ul>
          <li>English – Fluent</li>
          <li>Swahili – Fluent</li>
          <li>French – Fluent</li>
        </ul>
      </section>

      <section aria-labelledby="competencies-heading">
        <h2 id="competencies-heading">Core competencies</h2>
        <ul>
          <li>Analytical and problem-solving skills</li>
          <li>Software development and logical thinking</li>
          <li>Cybersecurity awareness and interest in secure systems</li>
          <li>Creative thinking and innovation</li>
          <li>Leadership and entrepreneurial initiative</li>
          <li>Adaptability and continuous learning</li>
          <li>Communication and collaboration</li>
          <li>Multilingual communication</li>
        </ul>
      </section>

      <section aria-labelledby="interests-heading">
        <h2 id="interests-heading">Professional interests</h2>
        <ul>
          <li>Cybersecurity and Information Security</li>
          <li>Cloud Security and Cloud Infrastructure</li>
          <li>Identity and Access Management (IAM)</li>
          <li>Application Security</li>
          <li>Security Automation</li>
          <li>Artificial Intelligence and Machine Learning</li>
          <li>Software Engineering</li>
          <li>Technology Entrepreneurship</li>
        </ul>
      </section>
    </main>
  );
}
