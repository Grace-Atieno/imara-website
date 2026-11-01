"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/prices", label: "Prices" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
  { href: "/cv", label: "Founder's CV" },
];

export default function SiteNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main">
      <ul>
        {navigation.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} aria-current={href === pathname ? "page" : undefined}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
