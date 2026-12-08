import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { site } from "@/lib/site";
import { getNpmDownloads } from "@/lib/npm";
import { getOpenVsxDownloads, getVsCodeInstalls } from "@/lib/vscode";
import { npmPackages, vscodeExtensions } from "@/data/portfolio-data";
import { ContactFooter, ProjectsArchive, SiteHeader } from "@/components/portfolio";

const pageTitle = `Projects | ${site.name}`;
const pageDescription =
  "Personal projects, client work, company work, and open-source developer tools I've built and shipped.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: `${site.url}/projects` },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${site.url}/projects`,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
};

export default async function ProjectsPage() {
  const [npmDownloads, vscodeInstalls, openVsxDownloads] = await Promise.all([
    getNpmDownloads(npmPackages.map((pkg) => pkg.name)),
    getVsCodeInstalls(vscodeExtensions.map((ext) => ext.id)),
    getOpenVsxDownloads(
      vscodeExtensions.flatMap((ext) => (ext.openVsxHref ? [ext.openVsxHref] : [])),
    ),
  ]);

  return (
    <div id="top" className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[760px] px-3 pb-5 sm:pb-10 pt-3 sm:px-6">
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 text-xs text-[var(--muted)] transition hover:text-[var(--primary)]"
        >
          <ArrowLeft
            size={13}
            strokeWidth={1.8}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:-translate-x-0.5"
          />
          Home
        </Link>

        <header className="mt-3 space-y-1">
          <h1 className="text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.04em] text-[var(--foreground)]">
            Projects
          </h1>
          <p className="text-sm sm:text-[15px] leading-6 text-[var(--muted)]">
            Personal projects, client work, company work, and open-source developer tools I&apos;ve built and shipped.
          </p>
        </header>

        <Suspense fallback={null}>
          <ProjectsArchive
            npmDownloads={npmDownloads}
            vscodeInstalls={vscodeInstalls}
            openVsxDownloads={openVsxDownloads}
          />
        </Suspense>

        <ContactFooter />
      </main>
    </div>
  );
}
