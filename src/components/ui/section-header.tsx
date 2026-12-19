interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  id?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  id,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 max-w-2xl space-y-2.5">
      <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
