import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f7f7f3]/90 backdrop-blur transition dark:border-white/10 dark:bg-black/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="text-sm font-semibold tracking-tight text-black dark:text-white"
        >
          Sahar Grira's Portfolio
        </a>

        <div className="flex items-center gap-6 text-sm text-black/70 dark:text-white/70">
          <a
            href="#about"
            className="transition hover:text-black dark:hover:text-white"
          >
            About
          </a>

          <a
            href="#projects"
            className="transition hover:text-black dark:hover:text-white"
          >
            Projects
          </a>

          <a
            href="#testing-mindset"
            className="transition hover:text-black dark:hover:text-white"
          >
            Mindset
          </a>

          <a
            href="#contact"
            className="transition hover:text-black dark:hover:text-white"
          >
            Contact
          </a>

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}