import Link from "next/link";

import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[#f8f7f2]">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h2
              className="mb-4 text-3xl text-[var(--color-heading)]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Lie Nino
            </h2>

            <p className="max-w-sm leading-7 text-[var(--color-text)]">
              Handmade cakes crafted with love, natural ingredients and a touch
              of elegance for every special moment.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-[var(--color-heading)]">
              Navigation
            </h3>

            <ul className="space-y-3">
              <li>
                <Link href="/">Home</Link>
              </li>

              <li>
                <Link href="/cakes">Cakes</Link>
              </li>

              <li>
                <Link href="/gallery">Gallery</Link>
              </li>

              <li>
                <Link href="/about">About</Link>
              </li>

              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-[var(--color-heading)]">
              Contact
            </h3>

            <div className="space-y-3 text-[var(--color-text)]">
              <p>📍 Mannheim, Germany</p>

              <p>📧 hello@lienino.de</p>

              <p>📞 +49 xxx xxx xxxx</p>
            </div>
          </div>
        </div>

        <div className="border-t border-[var(--color-border)] py-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Lie Nino Handmade Cakes. All rights
          reserved.
        </div>
      </Container>
    </footer>
  );
}
