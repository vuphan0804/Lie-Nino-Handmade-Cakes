"use client";

import Link from "next/link";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { useState } from "react";
import { navigation } from "@/constants/navigation";
import { Menu } from "lucide-react";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <header
        className="
        fixed
        top-0
        left-0
        z-50
        w-full
        border-b
        border-[var(--color-border)]
        bg-white/80
        backdrop-blur-md
      "
      >
        <Container>
          <nav className="flex h-20 items-center justify-between">
            {/* Brand */}
            <Link href="/" className="shrink-0">
              <h1
                className="text-3xl text-[var(--color-heading)]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Lie Nino
              </h1>
            </Link>

            {/* Desktop Navigation */}
            <ul className="hidden items-center gap-10 lg:flex">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="
                    text-[15px]
                    font-medium
                    text-[var(--color-text)]
                    transition-colors
                    duration-300
                    hover:text-[var(--color-primary)]
                  "
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Desktop Button */}
            <div className="hidden lg:block">
              <Button size="sm">Order Now</Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="icon"
              onClick={() => setIsOpen(true)}
              aria-label="Open Menu"
              className="lg:hidden"
            >
              <Menu size={22} />
            </Button>
          </nav>
        </Container>
      </header>

      <MobileMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
