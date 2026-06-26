import { ReactNode } from "react";

interface SectionTitleProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionTitleProps) {
  const alignmentClass =
    align === "center" ? "mx-auto text-center" : "text-left";

  const descriptionClass = align === "center" ? "mx-auto" : "";

  return (
    <div className={`max-w-3xl ${alignmentClass}`}>
      {eyebrow && (
        <p
          className="
            mb-4
            text-xs
            font-medium
            uppercase
            tracking-[6px]
            text-[var(--color-muted)]
          "
        >
          {eyebrow}
        </p>
      )}

      <h2
        className="
          text-4xl
          leading-tight
          text-[var(--color-heading)]

          sm:text-5xl
          lg:text-6xl
        "
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`
            mt-6
            max-w-2xl
            text-base
            leading-8
            text-gray-600

            sm:text-lg

            ${descriptionClass}
          `}
        >
          {description}
        </p>
      )}
    </div>
  );
}
