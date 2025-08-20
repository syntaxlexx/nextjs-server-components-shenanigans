"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const nav = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "Todos",
    href: "/todos",
  },
  {
    title: "About",
    href: "/about",
  },
  {
    title: "Contact",
    href: "/contact",
  },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header>
      <nav className="shadow-lg py-4">
        <ul className="container flex gap-x-8 gap-y-4 flex-wrap items-center justify-center">
          {nav.map((item) => (
            <li
              key={item.title}
              className={cn("hover:border-b hover:border-gray-200 transition", {
                "border-b-2 border-blue-300 text-blue-800 hover:border-blue-300 hover:border-b-2":
                  pathname === item.href,
              })}>
              <Link href={item.href}>{item.title}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
