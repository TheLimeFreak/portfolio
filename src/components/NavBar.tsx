"use client";

import Link from "next/link";
import { BsPersonFill } from "react-icons/bs";

const items = [
  { label: "Om", href: "#about-section" },
  { label: "Ferdigheter og Verktøy", href: "#skills-section" },
  { label: "Kontakt", href: "#contact-section" },
];

export default function NavBar() {
  return (
    <nav aria-label="Main Navigation">
      <div className="flex items-center justify-between px-3 py-3">
        <Link
          href="/"
          className="text-foreground inline-flex items-center justify-center gap-3"
        >
          <BsPersonFill className="h-full" />
          <span className="sr-only md:not-sr-only">Thomas Birk</span>
        </Link>
        <ul className="flex gap-6">
          {items.map((item) => (
            <li key={item.label}>
              <Link href={item.href} className="inline-flex items-center">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
