"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import MobileMenu from "./MobileMenu";
import { navigation } from "@/constants/navigation";
interface NavbarProps {
  isScrolled: boolean;
}
export default function Navbar({ isScrolled }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const pathname = usePathname();

  return (
    <>
      <header
        className={`
          fixed
          left-0
          z-40
          w-full

          transition-all
          duration-300
          ease-out

          ${isScrolled ? "top-0" : "top-9"}

          ${
            isScrolled
              ? "border-b border-[var(--color-border)] bg-white/90 backdrop-blur-xl shadow-sm"
              : "border-b border-transparent bg-white/75 backdrop-blur-md"
          }
        `}
      >
        <Container>
          <nav
            className={`
              flex
              items-center

              transition-all
              duration-300
              ease-out

              ${isScrolled ? "h-14" : "h-18"}
            `}
          >
            {/* Logo */}
            <Link href="/" className="flex shrink-0 items-center">
              <Image
                src="/cakes/logo-rmbg.png"
                alt="Lie Nino Handmade Cakes"
                width={180}
                height={60}
                priority
                className={`
                  w-auto
                  transition-all
                  duration-300
                  ease-out

                  ${isScrolled ? "h-10" : "h-12"}
                `}
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden flex-1 justify-center lg:flex">
              <ul className="flex items-center gap-8">
                {navigation.map((item) => {
                  const isActive = pathname === item.href;

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`
                          group
                          relative
                          py-2

                          text-[15px]
                          font-medium
                          tracking-wide

                          transition-colors
                          duration-300

                          ${
                            isActive
                              ? "text-[var(--color-primary)]"
                              : "text-[var(--color-text)] hover:text-[var(--color-primary)]"
                          }
                        `}
                      >
                        {item.label}

                        <span
                          className={`
                            absolute
                            bottom-0
                            left-1/2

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
                          `}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right Actions */}
            <div className="ml-auto flex items-center gap-3">
              <Button
                size="sm"
                className={`
                  transition-all
                  duration-300

                  ${isScrolled ? "px-4" : "px-5"}
                `}
              >
                <span className="lg:hidden">Order</span>
                <span className="hidden lg:inline">Order Now</span>
              </Button>

              <Button
                variant="icon"
                onClick={() => setIsOpen(true)}
                aria-label="Open Menu"
                className="lg:hidden"
              >
                <Menu size={22} />
              </Button>
            </div>
          </nav>
        </Container>
      </header>

      <MobileMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
