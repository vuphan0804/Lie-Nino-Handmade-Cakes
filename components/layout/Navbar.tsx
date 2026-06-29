"use client";

import Link from "next/link";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { navigation } from "@/constants/navigation";
import { Menu } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <>
      <header
        className={`
    fixed
    top-0
    left-0
    z-50
    w-full

   ${
     isScrolled
       ? "border-b border-[var(--color-border)]"
       : "border-b border-transparent"
   }

    transition-all
    duration-300
    ease-out

    ${
      isScrolled
        ? "bg-white/90 backdrop-blur-xl shadow-sm"
        : "bg-white/75 backdrop-blur-md"
    }
  `}
      >
        <Container>
          <nav
            className={`
    flex
    items-center
    justify-between

    transition-all
    duration-300
    ease-out

    ${isScrolled ? "h-[60px]" : "h-20"}
  `}
          >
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
            <ul className="hidden items-center gap-8 lg:flex">
              {" "}
              {navigation.map((item) => {
                const isActive = pathname === item.href;

                const linkClasses = `
      group
      relative
      py-2
      tracking-wide
      text-[15px]
      font-medium

      transition-colors
      duration-300

      ${
        isActive
          ? "text-[var(--color-primary)]"
          : "text-[var(--color-text)] hover:text-[var(--color-primary)]"
      }
    `;

                const underlineClasses = `
      absolute
      left-1/2
      bottom-0

      h-[2px]
      w-6

      -translate-x-1/2
      rounded-full

      bg-[var(--color-primary)]

      transition-all
      duration-300
      ease-out

      ${
        isActive
          ? "scale-x-100 opacity-100"
          : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
      }
    `;

                return (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClasses}>
                      {item.label}

                      <span className={underlineClasses} />
                    </Link>
                  </li>
                );
              })}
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
