"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { workItems, npmPackages, vscodeExtensions } from "@/data/portfolio-data";
import { LinkPreview } from "@/components/ui/link-preview";
import { TextHoverCard } from "@/components/ui/text-hover-card";
import { formatDownloads } from "@/lib/utils";
import SectionHeading from "./section-heading";

const MAX_INLINE_OPEN_SOURCE = 3;

export default function ProjectsSection({
  npmDownloads = {},
  vscodeInstalls = {},
  openVsxDownloads = {},
}: {
  npmDownloads?: Record<string, number>;
  vscodeInstalls?: Record<string, number>;
  openVsxDownloads?: Record<string, number>;
}) {
  const featured = workItems.filter((item) => item.featured);
  const visibleItems = featured.length > 0 ? featured : workItems.slice(0, 3);
  const totalCount = workItems.length + npmPackages.length + vscodeExtensions.length;
  const visibleNpmPackages = npmPackages.slice(0, MAX_INLINE_OPEN_SOURCE);
  const visibleVsCodeExtensions = vscodeExtensions.slice(0, MAX_INLINE_OPEN_SOURCE);

  return (
    <section id="work" className="mt-4 sm:mt-6 scroll-mt-6">
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <SectionHeading className="mb-0">Projects</SectionHeading>
        <Link
          href="/projects"
          className="group inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.08em] text-[var(--muted)] transition hover:text-[var(--primary)]"
        >
          All ({totalCount})
          <ArrowUpRight
            size={13}
            strokeWidth={1.8}
            aria-hidden="true"
            className="transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
      <div className="space-y-1.5 sm:space-y-2">
        {visibleItems.map((item) => (
          <div
            key={item.title}
            className="group flex items-center gap-2 sm:gap-3 py-1 text-[15px] text-[var(--muted)]"
          >
            <span className="relative inline-flex h-5 w-5 items-center justify-center overflow-hidden rounded-sm bg-[var(--primary-soft)] text-[10px] font-medium text-[var(--primary)] transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110">
              {item.logo ? (
                <Image src={item.logo} alt="" width={20} height={20} className="h-full w-full object-contain" />
              ) : (
                "•"
              )}
            </span>
            <span className="relative">
              {item.href ? (
                item.image ? (
                  <LinkPreview
                    url={item.href}
                    isStatic
                    imageSrc={item.image}
                    width={280}
                    height={160}
                    className="font-medium text-sm sm:text-base text-[var(--foreground)] decoration-[var(--primary)] decoration-1 transition hover:text-[var(--primary)]"
                  >
                    {item.title}
                  </LinkPreview>
                ) : (
                  <LinkPreview
                    url={item.href}
                    width={280}
                    height={160}
                    className="font-medium text-sm sm:text-base text-[var(--foreground)] decoration-[var(--primary)] decoration-1 underline-offset-4 transition hover:text-[var(--primary)]"
                  >
                    {item.title}
                  </LinkPreview>
                )
              ) : (
                <span className="font-medium text-[var(--foreground)]">{item.title}</span>
              )}
              <span className="text-[var(--muted)]">{` - ${item.note}`}</span>
            </span>
          </div>
        ))}
        <div className="group flex items-center gap-2 sm:gap-3 py-1 text-[15px] text-[var(--muted)]">
          <span className="relative inline-flex h-5 w-5 items-center justify-center overflow-hidden rounded-sm bg-[var(--primary-soft)] text-[10px] font-medium text-[var(--primary)] transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110">
            <Image src="/npm-logo.svg" alt="npm" width={20} height={20} className="h-full w-full object-contain" />
          </span>
          <span className="relative">
            <span className="font-medium text-sm sm:text-base text-[var(--foreground)]">npm packages</span>
            <span className="text-[var(--muted)]"> - </span>
            {visibleNpmPackages.map((pkg, pkgIndex) => {
              const downloads = npmDownloads[pkg.name];
              return (
                <span key={pkg.name}>
                  <TextHoverCard
                    href={pkg.href}
                    title={pkg.name}
                    description={pkg.description}
                    meta={
                      downloads ? (
                        <>
                          <Download size={11} strokeWidth={2} aria-hidden="true" />
                          {formatDownloads(downloads)} downloads last month
                        </>
                      ) : undefined
                    }
                  >
                    {pkg.name}
                  </TextHoverCard>
                  {pkgIndex < visibleNpmPackages.length - 1 && (
                    <span className="text-[var(--muted)]">, </span>
                  )}
                </span>
              );
            })}
            {npmPackages.length > MAX_INLINE_OPEN_SOURCE && (
              <>
                <span className="text-[var(--muted)]">, </span>
                <Link
                  href="/projects?category=open-source"
                  className="text-xs text-[var(--muted)] underline decoration-[var(--border)] underline-offset-2 transition hover:text-[var(--primary)] hover:decoration-[var(--primary)]"
                >
                  +{npmPackages.length - MAX_INLINE_OPEN_SOURCE} more
                </Link>
              </>
            )}
          </span>
        </div>
        <div className="group flex items-center gap-2 sm:gap-3 py-1 text-[15px] text-[var(--muted)]">
          <span className="relative inline-flex h-5 w-5 items-center justify-center overflow-hidden rounded-sm bg-[var(--primary-soft)] text-[10px] font-medium text-[var(--primary)] transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110">
            <Image src="/vscode-logo.png" alt="VS Code" width={20} height={20} className="h-full w-full object-contain p-0.5" />
          </span>
          <span className="relative">
            <span className="font-medium text-sm sm:text-base text-[var(--foreground)]">
              {vscodeExtensions.length > 1 ? "VS Code extensions" : "VS Code extension"}
            </span>
            <span className="text-[var(--muted)]"> - </span>
            {visibleVsCodeExtensions.map((ext, extIndex) => {
              const installs = vscodeInstalls[ext.id];
              const vsxDownloads = ext.openVsxHref ? openVsxDownloads[ext.openVsxHref] : undefined;
              return (
                <span key={ext.id} className="relative">
                  <TextHoverCard
                    href={ext.href}
                    title={ext.name}
                    description={ext.description}
                    meta={
                      installs || ext.openVsxHref ? (
                        <span className="flex w-full flex-col gap-1">
                          {/* Each store's own figure, exactly as shown on its page; never summed. */}
                          {installs ? (
                            <span className="flex items-center gap-1">
                              <Download size={11} strokeWidth={2} aria-hidden="true" />
                              {formatDownloads(installs)} installs
                              <span className="ml-auto">VS Code Marketplace</span>
                            </span>
                          ) : null}
                          {ext.openVsxHref ? (
                            <span className="flex items-center gap-1">
                              {vsxDownloads ? (
                                <>
                                  <Download size={11} strokeWidth={2} aria-hidden="true" />
                                  {formatDownloads(vsxDownloads)} downloads
                                </>
                              ) : null}
                              <a
                                href={ext.openVsxHref}
                                target="_blank"
                                rel="noreferrer"
                                className="ml-auto inline-flex items-center gap-0.5 font-medium text-[var(--foreground)] underline decoration-[var(--border)] underline-offset-2 transition hover:text-[var(--primary)] hover:decoration-[var(--primary)]"
                              >
                                Open VSX
                                <ArrowUpRight size={11} strokeWidth={2} aria-hidden="true" />
                              </a>
                            </span>
                          ) : null}
                        </span>
                      ) : undefined
                    }
                  >
                    {ext.name}
                  </TextHoverCard>
                  {extIndex < visibleVsCodeExtensions.length - 1 && (
                    <span className="text-[var(--muted)]">, </span>
                  )}
                </span>
              );
            })}
            {vscodeExtensions.length > MAX_INLINE_OPEN_SOURCE && (
              <>
                <span className="text-[var(--muted)]">, </span>
                <Link
                  href="/projects?category=open-source"
                  className="text-xs text-[var(--muted)] underline decoration-[var(--border)] underline-offset-2 transition hover:text-[var(--primary)] hover:decoration-[var(--primary)]"
                >
                  +{vscodeExtensions.length - MAX_INLINE_OPEN_SOURCE} more
                </Link>
              </>
            )}
          </span>
        </div>
      </div>
    </section>
  );
}
