import Link from "next/link";

interface LogoProps {
  href?: string;
  centered?: boolean;
}

export default function Logo({ href = "/", centered = false }: LogoProps) {
  return (
    <Link
      href={href}
      className={`
        inline-flex
        flex-col
        ${centered ? "items-center" : "items-start"}
      `}
    >
      <span
        className="
          text-3xl
          md:text-4xl
          tracking-wide
          text-[var(--color-heading)]
        "
        style={{ fontFamily: "var(--font-heading)" }}
      >
        Lie Nino
      </span>

      <span
        className="
          mt-1
          text-[11px]
          uppercase
          tracking-[4px]
          text-[var(--color-muted)]
        "
      >
        Handmade Cakes
      </span>
    </Link>
  );
}
