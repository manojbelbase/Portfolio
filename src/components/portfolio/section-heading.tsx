import { cn } from "@/lib/utils";

export default function SectionHeading({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)] text-black dark:text-white",
        className,
      )}
    >
      {children}
    </h2>
  );
}
