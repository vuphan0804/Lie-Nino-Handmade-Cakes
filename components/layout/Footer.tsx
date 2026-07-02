import Link from "next/link";
import Image from "next/image";

import Container from "@/components/ui/Container";

export default function Footer() {
  const footerLinkClasses = `
  text-[var(--color-text)]
  transition-colors
  duration-300
  ease-out

  hover:text-[var(--color-primary)]
`;
  return (
    <footer className="border-t border-[var(--color-border)] bg-white">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/">
              <Image
                src="/cakes/logo-rmbg.png"
                alt="Lie Nino Handmade Cakes"
                width={170}
                height={60}
                className="h-auto w-auto"
              />
            </Link>

            <p className="mt-6 leading-7 text-[var(--color-text)]">
              Handmade cakes crafted with natural ingredients for every special
              celebration.
            </p>
          </div>

          {/* Menu */}
          <div>
            <h3 className="font-semibold text-[var(--color-heading)]">Menu</h3>

            <ul className="mt-5 space-y-3">
              <li>
                <Link href="/" className={footerLinkClasses}>
                  Home
                </Link>
              </li>

              <li>
                <Link href="/cakes" className={footerLinkClasses}>
                  Cakes
                </Link>
              </li>

              <li>
                <Link href="/gallery" className={footerLinkClasses}>
                  Gallery
                </Link>
              </li>

              <li>
                <Link href="/about" className={footerLinkClasses}>
                  About
                </Link>
              </li>

              <li>
                <Link href="/contact" className={footerLinkClasses}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-[var(--color-heading)]">
              Contact
            </h3>

            <ul className="mt-5 space-y-3 text-[var(--color-text)]">
              <li>+49 xxx xxx xxxx</li>
              <li>hello@lienino.com</li>
              <li>Mannheim, Germany</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold text-[var(--color-heading)]">
              Follow Us
            </h3>

            <p className="mt-5 text-[var(--color-text)]">
              Follow our latest handmade creations on Instagram.
            </p>
          </div>
        </div>

        <div className="border-t border-[var(--color-border)] py-6 text-center text-sm text-[var(--color-text)]">
          © {new Date().getFullYear()} Lie Nino Handmade Cakes. All rights
          reserved.
        </div>
      </Container>
    </footer>
  );
}
