"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = { href: string; label: string };

export default function NavLinks({ links }: { links: NavItem[] }) {
  const pathname = usePathname();
  return (
    <>
      {links.map((link) => {
        const active = link.href === pathname;
        return (
          <Link
            key={link.label}
            href={link.href}
            className={`whitespace-nowrap border-b-2 py-1 hover:text-orange ${
              active ? "border-orange text-ink" : "border-transparent"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </>
  );
}
