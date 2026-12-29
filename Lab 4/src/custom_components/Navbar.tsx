"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" },
  { href: "/rendering", label: "Rendering" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [open, setOpen] = useState<boolean>(false);

  return (
    <nav className="border-b border-gray-200 dark:border-gray-700">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 p-4">
        <Button variant="secondary" className="sm:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</Button>
        <div className={`${open ? "flex" : "hidden"} order-last w-full flex-col gap-3 sm:order-none sm:flex sm:w-auto sm:flex-row sm:gap-6`}>
          {links.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={`hover:text-brand ${active ? "font-bold text-brand underline dark:text-teal-300" : ""}`}>
                {link.label}
              </Link>
            );
          })}
        </div>
        <ThemeToggle />
      </div>
    </nav>
  );
}
