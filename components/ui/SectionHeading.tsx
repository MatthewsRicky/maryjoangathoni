import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={`max-w-3xl ${
        centered ? "mx-auto text-center" : "text-left"
      } ${className}`}
    >
      {eyebrow && (
        <p
          className={`mb-5 text-[10px] font-medium uppercase tracking-[0.24em] ${
            light ? "text-champagne" : "text-muted-rose"
          }`}
        >
          {eyebrow}
        </p>
      )}

      <h2
        className={`font-serif text-4xl leading-[1.15] sm:text-5xl lg:text-6xl ${
          light ? "text-ivory" : "text-charcoal"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-6 max-w-2xl text-sm leading-7 sm:text-base sm:leading-8 ${
            centered ? "mx-auto" : ""
          } ${light ? "text-ivory/65" : "text-charcoal/65"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
