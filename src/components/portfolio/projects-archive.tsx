"use client";

import { useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Download } from "lucide-react";
import { workItems, npmPackages, vscodeExtensions } from "@/data/portfolio-data";
import type { WorkCategory, WorkItem } from "@/types";
import { LinkPreview } from "@/components/ui/link-preview";
import { cn, formatDownloads } from "@/lib/utils";
import SectionHeading from "./section-heading";

type FilterKey = "all" | WorkCategory | "open-source";

const VALID_FILTERS = new Set<FilterKey>([
  "all",
  "personal",
  "client",
  "company",
  "experiment",
  "open-source",
]);

function parseFilter(value: string | null): FilterKey {
  if (value && VALID_FILTERS.has(value as FilterKey)) {
    return value as FilterKey;
  }
  return "all";
}

function WorkRow({ item }: { item: WorkItem }) {
  return (
    <article className="group py-4 first:pt-2.5 last:pb-1">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-[var(--primary-soft)] text-[10px] font-medium text-[var(--primary)] transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110">
            {item.logo ? (
              <Image
                src={item.logo}
                alt=""
                width={20}
                height={20}
                className="h-full w-full object-contain"
              />
            ) : (
              "•"
            )}
          </span>
          <div className="min-w-0 text-sm sm:text-[15px]">
            {item.href ? (
              item.image ? (
                <LinkPreview
                  url={item.href}
                  isStatic
                  imageSrc={item.image}
                  width={280}
                  height={160}
                  className="font-medium text-[var(--foreground)] decoration-[var(--primary)] decoration-1 transition hover:text-[var(--primary)]"
                >
                  {item.title}
                </LinkPreview>
              ) : (
                <LinkPreview
                  url={item.href}
                  width={280}
                  height={160}
                  className="font-medium text-[var(--foreground)] decoration-[var(--primary)] decoration-1 underline-offset-4 transition hover:text-[var(--primary)]"
                >
                  {item.title}
                </LinkPreview>
              )
            ) : (
              <span className="font-medium text-[var(--foreground)]">{item.title}</span>
            )}
            {item.attribution && (
              <span className="ml-2 inline-flex items-center rounded border border-[var(--border)] bg-[var(--surface-soft)] px-1.5 py-0.5 text-[10px] leading-none text-[var(--muted)] align-middle">
                {item.attribution}
              </span>
            )}
            <span className="hidden text-[var(--muted)] sm:inline">{` - ${item.note}`}</span>
          </div>
        </div>

        {item.href && (
          <a
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="group/link inline-flex shrink-0 items-center gap-1 pt-0.5 text-[11px] uppercase tracking-[0.08em] text-[var(--muted)] transition hover:text-[var(--primary)]"
          >
            Visit
            <ArrowUpRight
              size={13}
              strokeWidth={1.8}
              aria-hidden="true"
              className="transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
            />
          </a>
        )}
      </div>

      <p className="mt-1.5 pl-7 sm:pl-8 text-[13px] sm:text-sm leading-relaxed text-[var(--muted)]">
        {item.description}
      </p>

      {item.highlights && item.highlights.length > 0 && (
        <ul className="mt-2 pl-7 sm:pl-8 space-y-1 text-[13px] leading-relaxed text-[var(--muted)]">
          {item.highlights.map((point) => (
            <li key={point} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--primary)]/70"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}

      {item.stack && item.stack.length > 0 && (
        <ul className="mt-2.5 pl-7 sm:pl-8 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {item.stack.map((tech) => (
            <li
              key={tech}
              className="rounded border border-[var(--border)] bg-[var(--surface-soft)] px-2 py-0.5 font-mono text-[11px] text-[var(--muted)]"
            >
              {tech}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default function ProjectsArchive({
  npmDownloads = {},
  vscodeInstalls = {},
  openVsxDownloads = {},
}: {
  npmDownloads?: Record<string, number>;
  vscodeInstalls?: Record<string, number>;
  openVsxDownloads?: Record<string, number>;
}) {
  const searchParams = useSearchParams();
  const [activeFilter, setActiveFilter] = useState<FilterKey>(() =>
    parseFilter(searchParams.get("category")),
  );

  const personalItems = workItems.filter((item) => item.category === "personal");
  const clientItems = workItems.filter((item) => item.category === "client");
  const companyItems = workItems.filter((item) => item.category === "company");
  const experiments = workItems.filter((item) => item.category === "experiment");
  const openSourceCount = npmPackages.length + vscodeExtensions.length;
  const totalCount = workItems.length + openSourceCount;

  const tabs: { key: FilterKey; label: string; count: number }[] = [
    { key: "all", label: "All", count: totalCount },
    ...(personalItems.length > 0
      ? [{ key: "personal" as const, label: "Personal", count: personalItems.length }]
      : []),
    ...(clientItems.length > 0
      ? [{ key: "client" as const, label: "Client Work", count: clientItems.length }]
      : []),
    ...(companyItems.length > 0
      ? [{ key: "company" as const, label: "Company Work", count: companyItems.length }]
      : []),
    ...(experiments.length > 0
      ? [{ key: "experiment" as const, label: "Experiments", count: experiments.length }]
      : []),
    ...(openSourceCount > 0
      ? [{ key: "open-source" as const, label: "Open Source", count: openSourceCount }]
      : []),
  ];

  const handleSelectFilter = (next: FilterKey) => {
    setActiveFilter(next);
    const nextUrl = next === "all" ? "/projects" : `/projects?category=${next}`;
    window.history.replaceState(null, "", nextUrl);
  };

  const showPersonal = activeFilter === "all" || activeFilter === "personal";
  const showClient = activeFilter === "all" || activeFilter === "client";
  const showCompany = activeFilter === "all" || activeFilter === "company";
  const showExperiments =
    experiments.length > 0 && (activeFilter === "all" || activeFilter === "experiment");
  const showOpenSource =
    openSourceCount > 0 && (activeFilter === "all" || activeFilter === "open-source");

  return (
    <div className="mt-4 sm:mt-5">
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-1.5"
      >
        {tabs.map((tab) => {
          const isActive = activeFilter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectFilter(tab.key)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs transition-colors",
                isActive
                  ? "border-[var(--primary)]/50 bg-[var(--primary-soft)] font-medium text-[var(--primary)]"
                  : "border-[var(--border)] bg-[var(--surface-soft)] text-[var(--muted)] hover:border-[var(--primary)]/30 hover:text-[var(--foreground)]",
              )}
            >
              <span>{tab.label}</span>
              <span className="font-mono text-[11px] opacity-75">{tab.count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 space-y-6">
        {showPersonal && personalItems.length > 0 && (
          <section aria-label="Personal projects">
            {activeFilter === "all" && <SectionHeading>Personal</SectionHeading>}
            <div className="divide-y divide-[var(--border)]">
              {personalItems.map((item) => (
                <WorkRow key={item.title} item={item} />
              ))}
            </div>
          </section>
        )}

        {showClient && clientItems.length > 0 && (
          <section aria-label="Client work">
            {activeFilter === "all" && <SectionHeading>Client Work</SectionHeading>}
            <div className="divide-y divide-[var(--border)]">
              {clientItems.map((item) => (
                <WorkRow key={item.title} item={item} />
              ))}
            </div>
          </section>
        )}

        {showCompany && companyItems.length > 0 && (
          <section aria-label="Company work">
            {activeFilter === "all" && <SectionHeading>Company Work</SectionHeading>}
            <div className="divide-y divide-[var(--border)]">
              {companyItems.map((item) => (
                <WorkRow key={item.title} item={item} />
              ))}
            </div>
          </section>
        )}

        {showExperiments && (
          <section aria-label="Experiments">
            {activeFilter === "all" && <SectionHeading>Experiments</SectionHeading>}
            <div className="divide-y divide-[var(--border)]">
              {experiments.map((item) => (
                <WorkRow key={item.title} item={item} />
              ))}
            </div>
          </section>
        )}

        {showOpenSource && (
          <section aria-label="Open source">
            {activeFilter === "all" && <SectionHeading>Open Source</SectionHeading>}
            <div className="divide-y divide-[var(--border)]">
              {npmPackages.map((pkg) => {
                const downloads = npmDownloads[pkg.name];
                return (
                  <article key={pkg.name} className="group py-3 first:pt-2 last:pb-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-2.5">
                        <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-[var(--primary-soft)] transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110">
                          <Image
                            src="/npm-logo.svg"
                            alt="npm"
                            width={20}
                            height={20}
                            className="h-full w-full object-contain"
                          />
                        </span>
                        <a
                          href={pkg.href}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-sm font-medium text-[var(--foreground)] transition hover:text-[var(--primary)]"
                        >
                          {pkg.name}
                        </a>
                        <span className="rounded border border-[var(--border)] bg-[var(--surface-soft)] px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-[var(--muted)]">
                          npm
                        </span>
                      </div>

                      <a
                        href={pkg.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group/link inline-flex shrink-0 items-center gap-1.5 pt-0.5 text-xs text-[var(--muted)] transition hover:text-[var(--primary)]"
                      >
                        {downloads ? (
                          <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                            <Download size={11} strokeWidth={2} aria-hidden="true" />
                            {formatDownloads(downloads)}/mo
                          </span>
                        ) : (
                          <span className="text-[11px] uppercase tracking-[0.08em]">npm</span>
                        )}
                        <ArrowUpRight
                          size={13}
                          strokeWidth={1.8}
                          aria-hidden="true"
                          className="transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                        />
                      </a>
                    </div>
                    <p className="mt-1 pl-7 sm:pl-8 text-[13px] sm:text-sm leading-relaxed text-[var(--muted)]">
                      {pkg.description}
                    </p>
                  </article>
                );
              })}

              {vscodeExtensions.map((ext) => {
                const installs = vscodeInstalls[ext.id];
                const vsxDownloads = ext.openVsxHref
                  ? openVsxDownloads[ext.openVsxHref]
                  : undefined;
                return (
                  <article key={ext.id} className="group py-3 first:pt-2 last:pb-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-2.5">
                        <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-[var(--primary-soft)] transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110">
                          <Image
                            src="/vscode-logo.png"
                            alt="VS Code"
                            width={20}
                            height={20}
                            className="h-full w-full object-contain p-0.5"
                          />
                        </span>
                        <a
                          href={ext.href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm sm:text-[15px] font-medium text-[var(--foreground)] transition hover:text-[var(--primary)]"
                        >
                          {ext.name}
                        </a>
                        <span className="rounded border border-[var(--border)] bg-[var(--surface-soft)] px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-[var(--muted)]">
                          VS Code
                        </span>
                      </div>

                      <a
                        href={ext.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group/link inline-flex shrink-0 items-center gap-1 pt-0.5 text-[11px] uppercase tracking-[0.08em] text-[var(--muted)] transition hover:text-[var(--primary)]"
                      >
                        Marketplace
                        <ArrowUpRight
                          size={13}
                          strokeWidth={1.8}
                          aria-hidden="true"
                          className="transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                        />
                      </a>
                    </div>

                    <p className="mt-1 pl-7 sm:pl-8 text-[13px] sm:text-sm leading-relaxed text-[var(--muted)]">
                      {ext.description}
                    </p>

                    {(installs || ext.openVsxHref) && (
                      <div className="mt-1.5 pl-7 sm:pl-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--muted)]">
                        {/* Each store's own figure, exactly as shown on its page; never summed. */}
                        {installs ? (
                          <a
                            href={ext.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 transition hover:text-[var(--primary)]"
                          >
                            <Download size={11} strokeWidth={2} aria-hidden="true" />
                            <span>{formatDownloads(installs)} installs · VS Code Marketplace</span>
                            <ArrowUpRight size={11} strokeWidth={2} aria-hidden="true" />
                          </a>
                        ) : null}
                        {ext.openVsxHref ? (
                          <a
                            href={ext.openVsxHref}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 transition hover:text-[var(--primary)]"
                          >
                            {vsxDownloads ? (
                              <>
                                <Download size={11} strokeWidth={2} aria-hidden="true" />
                                <span>{formatDownloads(vsxDownloads)} downloads ·</span>
                              </>
                            ) : null}
                            <span>Open VSX</span>
                            <ArrowUpRight size={11} strokeWidth={2} aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
