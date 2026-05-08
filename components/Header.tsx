"use client";

import { MenuItem } from "@/types";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export const Header = () => {
  const menuItems: MenuItem[] = [
    { name: "Accueil", href: "/" },
    { name: "A propos", href: "/about" },
    { name: "Projets", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-[#121212] py-4 px-8 flex items-center justify-between font-header relative">
      <h1 className="text-2xl text-primary font-bold">
        <Link href="/">AZGOLD</Link>
      </h1>

      {/* Desktop nav */}
      <nav className="hidden md:flex ml-8 space-x-8">
        {menuItems.map((item) => (
          <Link
            href={item.href}
            key={item.name}
            className={`hover:underline hover:text-primary hover:font-bold decoration-2 underline-offset-8 ${pathname === item.href ? "underline text-primary font-bold" : ""}`}
          >
            {item.name}
          </Link>
        ))}
      </nav>

      {/* Hamburger button */}
      <button
        className="md:hidden flex flex-col justify-center items-center gap-1.5 w-8 h-8"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle menu"
        aria-expanded={isOpen}
      >
        <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
        <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${isOpen ? "opacity-0" : ""}`} />
        <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
      </button>

      {/* Mobile menu */}
      {isOpen && (
        <nav className="md:hidden absolute top-full left-0 w-full bg-[#121212] flex flex-col items-center gap-6 py-6 z-50">
          {menuItems.map((item) => (
            <Link
              href={item.href}
              key={item.name}
              onClick={() => setIsOpen(false)}
              className={`hover:underline hover:text-primary hover:font-bold decoration-2 underline-offset-8 ${pathname === item.href ? "underline text-primary font-bold" : ""}`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};
