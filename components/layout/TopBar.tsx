import Link from "next/link";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa6";

import Container from "@/components/ui/Container";

interface TopBarProps {
  isScrolled: boolean;
}

const highlights = ["Natural", "Fresh", "Made with Love"];

const socials = [
  {
    label: "Facebook",
    href: "#",
    icon: FaFacebookF,
  },
  {
    label: "Instagram",
    href: "#",
    icon: FaInstagram,
  },
  {
    label: "WhatsApp",
    href: "#",
    icon: FaWhatsapp,
  },
];

export default function TopBar({ isScrolled }: TopBarProps) {
  return (
    <div
      className={`
fixed
top-0
left-0
z-50
w-full

bg-[var(--color-primary)]
text-white

transition-transform
transition-opacity
duration-300
ease-out

${isScrolled ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"}
`}
    >
      <Container>
        <div className="flex h-9 items-center justify-between text-[12px]">
          {/* Left */}
          <div className="hidden items-center lg:flex">
            <span>Handmade Cakes in Germany</span>

            {highlights.map((item) => (
              <div key={item} className="flex items-center">
                <span className="mx-2 opacity-50">•</span>
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Right */}
          <div className="ml-auto flex items-center gap-5">
            <div className="hidden items-center gap-4 md:flex">
              {socials.map(({ label, href, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="transition-opacity duration-200 hover:opacity-75"
                >
                  <Icon size={13} />
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider">
              <button className="font-semibold">EN</button>

              <span className="opacity-50">/</span>

              <button className="opacity-70 transition hover:opacity-100">
                DE
              </button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
