"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import { TextMorph } from "torph/react";
import { cn } from "@/lib/utils";

const TECHS = [
  { name: "Next.js", logo: "/nextjs-favicon.webp" },
  { name: "React.js", logo: "/react-logo.svg" },
  { name: "TypeScript", logo: "/typescript-logo.svg" },
  { name: "Express.js", logo: "/express-logo.svg", darkInvert: true },
  { name: "Tailwind CSS", logo: "/tailwindcss-logo.svg" },
  { name: "shadcn", logo: "/shadcn-logo.svg", darkInvert: true },
] as const;

const CYCLE_MS = 2000;

type HeroTechMorphProps = {
  suffix?: ReactNode;
};

export function HeroTechMorph({ suffix }: HeroTechMorphProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % TECHS.length);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      className="inline-flex min-w-[8.25rem] items-center gap-1 align-middle whitespace-nowrap"
      aria-label={TECHS.map((t) => t.name).join(", ")}
    >
      <span aria-hidden="true" className="relative inline-block h-4 w-4 shrink-0">
        {TECHS.map((tech, i) => (
          <Image
            key={tech.name}
            src={tech.logo}
            alt=""
            width={16}
            height={16}
            className={cn(
              "absolute inset-0 h-4 w-4 transition-opacity duration-300 motion-reduce:transition-none",
              i === index ? "opacity-100" : "opacity-0",
              "darkInvert" in tech && tech.darkInvert && "dark:invert",
            )}
          />
        ))}
      </span>
      <span className="inline-flex items-baseline">
        <TextMorph duration={450} respectReducedMotion className="font-medium underline">
          {TECHS[index].name}
        </TextMorph>
        {suffix}
      </span>
    </span>
  );
}
