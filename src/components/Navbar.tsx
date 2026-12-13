"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="print-frame">
      <nav className="print-shell print-nav" aria-label="Main navigation">
        <Link href="/" className="print-mark" aria-label="Andrew Posadas home">AP</Link>
        <span className="print-rule" aria-hidden="true" />
        <div className="print-nav-links">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={href === pathname ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
