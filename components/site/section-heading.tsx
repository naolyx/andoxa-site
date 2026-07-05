export function SectionHeading({
  title,
  sub,
}: {
  title: string;
  sub?: string;
}) {
  return (
    <div className="mb-12 text-center">
      <h2 className="mb-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {sub && (
        <p className="mx-auto max-w-xl text-lg leading-relaxed text-muted-foreground">
          {sub}
        </p>
      )}
    </div>
  );
}
