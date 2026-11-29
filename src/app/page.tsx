import type { Metadata } from "next";
import { site } from "@/lib/site";
import { getNpmDownloads } from "@/lib/npm";
import { npmPackages, workItems } from "@/data/portfolio-data";
import {
  AchievementSection,
  ContactFooter,
  EducationSection,
  ExperienceSection,
  GithubActivitySection,
  HeroSection,
  MusicSection,
  ProjectsSection,
  SiteHeader,
  TechStackSection,
  WritingSection,
} from "@/components/portfolio";

export const metadata: Metadata = {
  alternates: { canonical: site.url },
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      url: site.url,
      image: `${site.url}/profile-cropped.webp`,
      jobTitle: "Full Stack Developer",
      description: site.description,
      homeLocation: {
        "@type": "Country",
        name: "Nepal",
      },
      worksFor: {
        "@type": "Organization",
        name: "Route2Uni International Group",
        url: "https://route2unigroup.com",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Butwal Kalika Campus",
        url: "https://btlkalikacampus.edu.np/",
      },
      sameAs: site.profiles,
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Nest.js",
        "Express.js",
        "PostgreSQL",
        "Full-stack development",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profile`,
      url: site.url,
      name: site.title,
      description: site.description,
      inLanguage: "en",
      isPartOf: { "@id": `${site.url}/#website` },
      mainEntity: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "ItemList",
      name: "Featured Projects & Open-Source Packages by Manoj Belbase",
      itemListElement: [
        ...workItems.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: item.title,
            description: item.description,
            url: item.href,
            creator: { "@id": `${site.url}/#person` },
          },
        })),
        ...npmPackages.map((pkg, index) => ({
          "@type": "ListItem",
          position: workItems.length + index + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: pkg.name,
            description: pkg.description,
            url: pkg.href,
            programmingLanguage: "TypeScript",
            author: { "@id": `${site.url}/#person` },
          },
        })),
      ],
    },
  ],
};

export default async function Home() {
  const npmDownloads = await getNpmDownloads(npmPackages.map((pkg) => pkg.name));

  return (
    <div id="top" className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <main className="mx-auto w-full max-w-[760px] px-3 pb-5 sm:pb-10 pt-1 sm:px-6">
        <HeroSection />
        <ProjectsSection npmDownloads={npmDownloads} />
        <ExperienceSection />
        <AchievementSection />
        <EducationSection />
        <WritingSection />
        <TechStackSection />
        <GithubActivitySection />
        <MusicSection />
        <ContactFooter />
      </main>
    </div>
  );
}
