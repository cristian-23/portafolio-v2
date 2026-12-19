import type { Dictionary } from "@/i18n/dictionaries";
import { portfolioData } from "@/data/portfolio";

interface FooterProps {
  dict: Dictionary["footer"];
}

export function Footer({ dict }: FooterProps) {
  const { profile } = portfolioData;

  return (
    <footer className="border-t border-white/[0.06] py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-2 px-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-8">
        <p>© 2026 {profile.name}</p>
        <p>{dict.builtWith}</p>
      </div>
    </footer>
  );
}
