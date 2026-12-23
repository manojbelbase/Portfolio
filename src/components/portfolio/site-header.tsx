import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "@/components/theme-toggle";

export default function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-[760px] items-center justify-between px-4 pb-2 pt-6 sm:px-6">
      <div className="flex items-center">
        <Link
          href="/"
          aria-label="Back to home"
          className="site-logo relative inline-flex rounded-full transition-opacity hover:opacity-80"
        >
          <Image
            src="/logo.webp"
            alt="Manoj Belbase logo"
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-contain dark:invert"
            priority
          />
        </Link>
      </div>
      <nav
        aria-label="Portfolio sections"
        className="flex items-center gap-3 text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]"
      >
        <Link href="/projects" className="transition hover:text-[var(--foreground)]">
          Projects
        </Link>
        <Link href="/#writing" className="hidden transition hover:text-[var(--foreground)] sm:inline">
          Writing
        </Link>
        <Link href="/#contact" className="hidden transition hover:text-[var(--foreground)] sm:inline">
          Contact
        </Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}
