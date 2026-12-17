// The big title with a gold shadow, and the typewriter line under it.
// Every screen needs exactly one "main" heading, for screen readers.
export function SectionHeading({
  title,
  subtitle,
  main = false,
}: {
  title: string;
  subtitle?: string;
  main?: boolean;
}) {
  const Tag = main ? "h1" : "h2";

  return (
    <>
      <Tag className="mb-3 font-poster text-title tracking-title zoomed:text-heading uppercase text-shadow-title">
        {title}
      </Tag>
      {subtitle && (
        <p className="mb-stack font-typewriter text-typed uppercase">
          {subtitle}
        </p>
      )}
    </>
  );
}
