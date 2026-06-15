import { personalInfo } from "../data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-text-muted">
        <p>
          © {year}{" "}
          <span className="text-text font-medium">{personalInfo.name}</span>.
          All rights reserved.
        </p>
        <p className="font-mono text-xs">
          Built with React + TypeScript + Tailwind
        </p>
      </div>
    </footer>
  );
}
