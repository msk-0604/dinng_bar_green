type SectionHeadingProps = {
  overline?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  overline,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      {overline ? (
        <p className="text-xs tracking-[0.22em] text-[var(--green-700)]">{overline}</p>
      ) : null}
      <h2 className="mt-2 text-2xl font-semibold leading-tight md:text-4xl">{title}</h2>
      {description ? (
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-600)] md:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
