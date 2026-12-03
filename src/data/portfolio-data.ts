import type {
  EducationItem,
  ExperienceItem,
  NpmPackage,
  TechStackGroup,
  VsCodeExtension,
  WorkItem,
  WritingItem,
} from "@/types";

export const workItems: WorkItem[] = [
  { title: "DodgeVPN", note: "Secure VPN service", description: "A secure and reliable VPN service with online privacy, data encryption, and unrestricted internet access.", href: "https://dodgevpn.com/", image: "/dodgevpn-preview.webp", logo: "/dodgevpn-logo.ico" },
  { title: "SimplePatro", note: "Minimal Nepali calendar", description: "An ad-free Nepali Patro (Bikram Sambat) with tithi, events, and a clean everyday interface on web, iOS, and Android.", href: "https://www.simplepatro.com/", logo: "/simplepatro-logo.ico" },
  { title: "ScheduleMate AI", note: "AI scheduling assistant", description: "Plans and manages calendar events through natural language.", href: "https://schedulemateai.vercel.app/", image: "/schedulemate-preview.webp", logo: "/schedulemate-logo.ico" },
  { title: "Nisan Education Hub", note: "EPS-TOPIK Korean language institute", description: "An SEO-optimized Next.js website for Nisan Education Hub Pvt. Ltd. (Salik Sir Korean) in Butwal featuring EPS-TOPIK programs, 760+ free YouTube lessons, and UBT app showcase.", href: "https://nisaneducationhub.vercel.app/", image: "/nisaneducationhub.webp", logo: "/nisaneducationhub-logo.webp" },
  { title: "Jiban Multi Agro", note: "Agriculture ecommerce & services", description: "An ecommerce and services website for fruit saplings, field visits, soil testing, and agricultural support.", href: "https://www.jibanmultiagro.com.np/", image: "/jibanmultiagro-preview.webp", logo: "/jibanmultiagro-logo.ico" },
  { title: "CaseoPro", note: "iGaming & digital marketing platform", description: "A powerful and scalable iGaming and digital marketing platform offering smart strategies, engaging user experiences, and tools that help gaming brands grow.", href: "https://caseopro.vercel.app/", image: "/caseopro-preview.webp", logo: "/caseopro-logo.svg" },
];

export const npmPackages: NpmPackage[] = [
  { name: "miti-pariwartan", href: "https://www.npmjs.com/package/miti-pariwartan", description: "Lightweight offline Nepali Bikram Sambat ↔ AD date converter." },
  { name: "ai-response-parser", href: "https://www.npmjs.com/package/ai-response-parser", description: "React component to render AI responses with markdown + code highlight." },
];

export const vscodeExtensions: VsCodeExtension[] = [
  { name: "Committor", id: "ManojBelbase.committor", href: "https://marketplace.visualstudio.com/items?itemName=ManojBelbase.committor", openVsxHref: "https://open-vsx.org/extension/manojbelbase/committor", description: "AI that writes your Git commits: meaningful, conventional commit messages from staged changes using GPT-4o, Gemini, DeepSeek, and more." },
];

export const techStackGroups: TechStackGroup[] = [
  {
    label: "Frontend",
    items: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
  },
  {
    label: "Backend & Data",
    items: ["Node.js", "Nest.js", "Express.js", "PostgreSQL", "REST APIs", "Swagger / OpenAPI Codegen"],
  },
  {
    label: "Tooling & DevOps",
    items: ["Docker", "Git", "Monorepos (Turborepo)", "pnpm"],
  },
];

export const education: EducationItem[] = [
  { period: "2021 — 2025", degree: "Bachelor of Computer Application (BCA)", institution: "Butwal Kalika Campus", href: "https://btlkalikacampus.edu.np/" },
  { period: "2018 — 2020", degree: "Secondary Level Education", institution: "Kanti Secondary School (+2 Science)", href: "https://kanti.edu.np/" },
];

export const writingItems: WritingItem[] = [
  { title: "How OpenAPI Codegen Simplifies API Integration in Frontend Development", meta: "Medium", href: "https://medium.com/@manojbelbase/openapi-codegen-and-swagger-explained-a-beginners-guide-for-frontend-developers-c91fdac1d62e?postPublishedType=repub" },
  { title: "Frontend Monorepos Explained: A Beginner’s Guide with Turborepo and PNPM", meta: "Medium", href: "https://medium.com/@manojbelbase/frontend-monorepos-explained-a-beginners-guide-with-turborepo-and-pnpm-6167bab5edba" },
  { title: "Nepal's Digital ID Revolution: What You Need to Know", meta: "Medium", href: "https://medium.com/@manojbelbase/nepals-digital-id-revolution-what-you-need-to-know-about-the-national-identity-card-8fb6b0ff6229" },
];

export const experience: ExperienceItem[] = [
  {
    period: "Sep 2026 — Present",
    role: "Frontend Developer",
    company: "Route2Uni International Group",
    href: "https://route2unigroup.com",
    logo: "/route2uni-logo.webp",
    description: "Leading frontend development on",
    projectsPrefix: "",
    projects: [
      { name: "Dreams Care Homes HRM", logo: "/dreams-care-homes-logo.ico" , href: "https://www.dreamscarehomes.co.uk/"},
    ],
    continuation: "Shaping technical decisions and shipping core features from design to production, collaborating closely with designers and backend engineers to build fast, maintainable interfaces.",
  },
  {
    period: "Aug 2025 — Aug 2026",
    role: "Frontend Developer",
    company: "BlackTech",
    href: "https://blacktech.com.np",
    logo: "/blacktech-logo.ico",
    description: "Built responsive interfaces and improved frontend performance across BlackTech products including",
    projectsPrefix: "",
    projects: [
      { name: "RestroX", logo: "/restrox-logo.ico" , href: "https://restrox.com/"},
      { name: "SimplePatro", logo: "/simplepatro-logo.ico" , href: "https://simplepatro.com/"},
    ],
    continuation: "Worked closely with designers and engineers to refine everyday user flows, fix UI edge cases, and keep the apps fast and reliable across devices.",
  },
  {
    period: "Dec 2024 — Jul 2025",
    role: "Full Stack Developer",
    company: "Web Studio Nepal",
    href: "https://webstudionepal.com/",
    logo: "/webstudionepal-logo.webp",
    description: "Built end-to-end ecommerce platforms and SEO-friendly web applications for businesses across different industries, handling frontend interfaces, backend APIs, and performance.",
  },
];

export const spotifyTrackUri = "spotify:track:6H7fLdt0AeWpuxUKXuXWrx";
