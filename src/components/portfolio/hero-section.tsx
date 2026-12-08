import Image from "next/image";
import { MousePointerClick } from "lucide-react";
import { TiltGlowImage } from "@/components/ui/tilt-glow-image";
import { ProfileMascot } from "./profile-mascot";
import { HeroInlineIcon, HeroKeyword, HeroKhukuri, HeroMotionWord } from "./hero-keyword";

export default function HeroSection() {
  return (
    <section>
      <TiltGlowImage
        src="/banner.webp"
        alt="Manoj Belbase banner"
        className="aspect-[16/6] w-full rounded-lg sm:aspect-[1440/500] lg:aspect-[1440/430]"
      />
      <div className="relative ml-5 -mt-10 hidden md:block">
        <div data-profile-photo className="h-16 w-16 overflow-hidden rounded-lg bg-[#1a1a1a] ring-[var(--background)] border border-gray-100 transition-opacity duration-150 motion-reduce:transition-none dark:border-gray-600">
          <Image
            src="/profile-cropped.webp"
            alt="Manoj Belbase"
            width={64}
            height={64}
            className="h-full w-full object-cover object-top"
            priority
          />
        </div>
      </div>
      <div className="mt-1 space-y-1 sm:space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <h1 className="flex min-w-0 flex-wrap items-center gap-2 text-3xl sm:text-[2rem] font-semibold tracking-[-0.05em] text-[var(--foreground)]">
          Manoj Belbase
          <svg
            viewBox="0 0 24 24"
            aria-label="Verified"
            role="img"
            className="h-5 w-5 shrink-0 text-[var(--primary)]"
            fill="currentColor"
          >
            <title>Verified</title>
            <path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z" />
          </svg>
          <span className="inline-flex text-base leading-none" role="img" aria-label="Nepal">
            🇳🇵
          </span>
          </h1>
          <ProfileMascot />
        </div>

        <div className="space-y-1.5 sm:space-y-2 text-[15px] leading-7 text-[var(--muted)]">
          <p>
            I&apos;m a <HeroKhukuri label="Full Stack Developer" />{" "}
            turning complex ideas into end-to-end web applications, with a focus on{" "}
            <HeroInlineIcon emoji="🤔" label="thoughtful architecture" />
            {", "}
            <HeroMotionWord label="smooth interactions" />
            {", and products that are "}
            <HeroKeyword
              icon={MousePointerClick}
              label="easy to use"
              tip="Clear UX on the surface and reliable APIs underneath, simple to use and maintain."
            />
            .
          </p>
          <p>
            From responsive interfaces and  <strong> reusable UI</strong> systems to scalable{" "}
            <strong>backend services</strong> and <strong>LLM integrations</strong>, I ship
            practical software built to maintain and scale.
          </p>
        </div>
      </div>
    </section>
  );
}
