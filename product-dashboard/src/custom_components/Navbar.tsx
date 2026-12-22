"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="navbar" aria-label="Main navigation">
      <Link className="brand" href="/">ProductDesk</Link>
      <div className="navLinks">
        {links.map((link) => {
          const active = pathname === link.href || (link.href === "/products" && pathname.startsWith("/products"));
          return <Link key={link.href} className={active ? "navLink navLinkActive" : "navLink"} aria-current={active ? "page" : undefined} href={link.href}>{link.label}</Link>;
        })}
      </div>
    </nav>
  );
}
