"use client";

import Link from "next/link";

import { X } from "lucide-react";

import Button from "@/components/ui/Button";
import { navigation } from "@/constants/navigation";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`
          fixed inset-0 z-40 bg-black/40 transition-opacity duration-300
          ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}
        `}
      />

      {/* Drawer */}
      <aside
        className={`
          fixed top-0 right-0 z-50

          h-screen
          w-80
          max-w-[85vw]

          bg-white
          shadow-xl

          transition-transform duration-300

          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="flex h-20 items-center justify-between border-b px-6">
          <h2
            className="text-2xl text-[var(--color-heading)]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Lie Nino
          </h2>

          <Button variant="icon" onClick={onClose} aria-label="Close Menu">
            <X size={22} />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col p-6">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="
                border-b
                py-4

                text-lg

                transition-colors

                hover:text-[var(--color-primary)]
              "
            >
              {item.label}
            </Link>
          ))}

          <Button className="mt-8 w-full" size="lg">
            Order Now
          </Button>
        </nav>
      </aside>
    </>
  );
}
