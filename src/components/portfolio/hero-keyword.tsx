import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type HeroKeywordProps = {
  icon: LucideIcon;
  label: string;
  tip: string;
  children?: ReactNode;
};

/** Shared easing so every hero interaction feels like one system. */
const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/**
 * Shared keyword base: a faint resting underline plus a primary line that
 * draws left-to-right on hover/focus. `group` must be set by the caller.
 */
const keywordBase = cn(
  "relative inline cursor-default rounded-sm font-medium text-[var(--foreground)]",
  "bg-[linear-gradient(var(--primary),var(--primary)),linear-gradient(var(--border),var(--border))]",
  "bg-[length:0%_1px,100%_1px] bg-[position:0_100%] bg-no-repeat",
  `transition-[background-size] duration-300 ${EASE} motion-reduce:transition-none`,
  "hover:bg-[length:100%_1px,100%_1px] focus-visible:bg-[length:100%_1px,100%_1px] active:bg-[length:100%_1px,100%_1px]",
  "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--primary)]",
);

/** One-shot sheen (not looping) for text that uses bg-clip-text. */
const sheenText = cn(
  "bg-[linear-gradient(110deg,var(--foreground)_40%,var(--primary)_50%,var(--foreground)_60%)] bg-[length:220%_100%] bg-clip-text text-transparent",
  "motion-reduce:animate-none",
);

function SheenWord({ label, group, as: Tag = "span" }: { label: string; group: string; as?: "span" | "strong" }) {
  return (
    <span tabIndex={0} aria-label={label} className={cn(group, keywordBase)}>
      <Tag
        aria-hidden="true"
        style={{ backgroundPosition: "120% 0" }}
        className={cn(
          sheenText,
          Tag === "strong" && "font-semibold",
          // Tailwind needs literal class names per group, so they're listed explicitly below.
          group === "group/motion" &&
            "group-hover/motion:animate-[sheen_0.9s_cubic-bezier(0.22,1,0.36,1)_1] group-focus-visible/motion:animate-[sheen_0.9s_cubic-bezier(0.22,1,0.36,1)_1] group-active/motion:animate-[sheen_0.9s_cubic-bezier(0.22,1,0.36,1)_1]",
          group === "group/khukuri" &&
            "group-hover/khukuri:animate-[sheen_0.9s_cubic-bezier(0.22,1,0.36,1)_1] group-focus-visible/khukuri:animate-[sheen_0.9s_cubic-bezier(0.22,1,0.36,1)_1] group-active/khukuri:animate-[sheen_0.9s_cubic-bezier(0.22,1,0.36,1)_1]",
        )}
      >
        {label}
      </Tag>
    </span>
  );
}

export function HeroMotionWord({ label }: { label: string }) {
  return <SheenWord label={label} group="group/motion" />;
}

/** "Full Stack Developer": same sheen as the other keywords, set in bold. */
export function HeroKhukuri({ label }: { label: string }) {
  return <SheenWord label={label} group="group/khukuri" as="strong" />;
}

export function HeroKeyword({ icon: Icon, label, tip, children }: HeroKeywordProps) {
  return (
    <span tabIndex={0} className={cn("group/keyword", keywordBase)}>
      {children ?? label}
      <span className="sr-only">: {tip}</span>

      {/* tooltip card */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 w-56 -translate-x-1/2",
          "rounded-lg border border-[var(--border)] bg-[var(--surface)]/95 p-2.5 text-left backdrop-blur-md",
          "text-xs font-normal leading-5 text-[var(--muted)] shadow-[0_8px_30px_-12px_rgba(0,0,0,0.35)]",
          "translate-y-1 opacity-0 scale-[0.98]",
          `transition-[opacity,transform] duration-200 ${EASE} motion-reduce:transition-none`,
          "group-hover/keyword:translate-y-0 group-hover/keyword:opacity-100 group-hover/keyword:scale-100",
          "group-focus-visible/keyword:translate-y-0 group-focus-visible/keyword:opacity-100 group-focus-visible/keyword:scale-100",
          "group-active/keyword:translate-y-0 group-active/keyword:opacity-100 group-active/keyword:scale-100",
        )}
      >
        <span className="mb-0.5 flex items-center gap-1.5 font-medium text-[var(--foreground)]">
          <Icon className="size-3.5 text-[var(--primary)]" strokeWidth={2.2} />
          {label}
        </span>
        {tip}
      </span>
    </span>
  );
}

/**
 * Same underline as the other keywords; the icon/emoji floats in just above
 * the word, so surrounding text never shifts.
 */
export function HeroInlineIcon({
  icon: Icon,
  emoji,
  label,
}: {
  icon?: LucideIcon;
  emoji?: string;
  label: string;
}) {
  return (
    <span
      tabIndex={0}
      aria-label={emoji ? `${label} ${emoji}` : label}
      className={cn("group/inline", keywordBase)}
    >
      {label}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-full right-0 inline-flex items-center justify-center",
          "translate-y-1 opacity-0",
          `transition-[opacity,transform] duration-300 ${EASE} motion-reduce:transition-none`,
          "group-hover/inline:translate-y-0 group-hover/inline:opacity-100",
          "group-focus-visible/inline:translate-y-0 group-focus-visible/inline:opacity-100",
          "group-active/inline:translate-y-0 group-active/inline:opacity-100",
        )}
      >
        {emoji ? (
          <span className="text-sm leading-none">{emoji}</span>
        ) : (
          Icon && <Icon className="size-3.5 text-[var(--primary)]" strokeWidth={2.2} />
        )}
      </span>
    </span>
  );
}
