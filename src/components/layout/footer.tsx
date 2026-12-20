import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { profile } = portfolioData;

  return (
    <footer className="border-t border-white/[0.06] py-8">
      <div className="mx-auto flex max-w-5xl items-center justify-center px-5 text-xs text-muted-foreground sm:justify-start sm:px-8">
        <p>© 2026 {profile.name}</p>
      </div>
    </footer>
  );
}
