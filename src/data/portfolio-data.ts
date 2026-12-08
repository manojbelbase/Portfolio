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
 
  {
    title: "DodgeVPN",
    note: "Secure VPN service",
    description:
      "Built the full website for DodgeVPN, a privacy-focused VPN service, while working at Web Studio Nepal.",
    category: "company",
    featured: true,
    attribution: "at Web Studio Nepal",
    highlights: [
      "Built complete website pages covering VPN features, online privacy, data encryption, and unrestricted access.",
      "Focused on responsive design, clean visual hierarchy, and fast load performance across devices.",
    ],
    href: "https://dodgevpn.com/",
    image: "/dodgevpn-preview.webp",
    logo: "/dodgevpn-logo.ico",
  },
   {
    title: "SimplePatro",
    note: "Nepali calendar landing page",
    description:
      "Built the landing page for SimplePatro, an ad-free Nepali (Bikram Sambat) calendar with tithi and events, while working at BlackTech.",
    category: "company",
    featured: true,
    attribution: "at BlackTech",
    highlights: [
      "Translated product messaging into a clean, responsive landing page showcasing the web, iOS, and Android apps.",
      "Refined UI polish, layout responsiveness, and performance alongside the BlackTech team.",
    ],
    href: "https://www.simplepatro.com/",
    logo: "/simplepatro-logo.ico",
  },
  {
    title: "ScheduleMate AI",
    note: "AI scheduling assistant",
    description:
      "Built end-to-end as a solo full-stack web application that plans and manages calendar events through natural language.",
    category: "personal",
    featured: true,
    highlights: [
      "Owned the entire product solo — frontend UI, backend APIs, and natural-language scheduling workflow.",
      "Designed a streamlined conversational interface for creating, organizing, and managing calendar events.",
    ],
    href: "https://schedulemateai.vercel.app/",
    image: "/schedulemate-preview.webp",
    logo: "/schedulemate-logo.ico",
  },
  {
    title: "Nisan Education Hub",
    note: "EPS-TOPIK Korean language institute",
    description:
      "Designed and built an SEO-optimized Next.js website solo for Nisan Education Hub Pvt. Ltd. (Salik Sir Korean) in Butwal.",
    category: "client",
    highlights: [
      "Built responsive course, lesson, and resource pages with clean navigation and mobile-first layouts.",
      "Implemented technical SEO, fast page loads, and clear inquiry flows for prospective students.",
    ],
    href: "https://nisaneducationhub.vercel.app/",
    image: "/nisaneducationhub.webp",
    logo: "/nisaneducationhub-logo.webp",
  },
  {
    title: "Jiban Multi Agro",
    note: "Agriculture ecommerce & services",
    description:
      "Built end-to-end as a full-stack ecommerce and agricultural services platform for fruit saplings, field visits, soil testing, and farmer support.",
    category: "client",
    highlights: [
      "Engineered both the customer-facing storefront and backend workflows for products and agricultural services.",
      "Delivered a responsive, accessible experience tailored for agricultural customers across devices.",
    ],
    href: "https://www.jibanmultiagro.com.np/",
    image: "/jibanmultiagro-preview.webp",
    logo: "/jibanmultiagro-logo.ico",
  },
  {
    title: "CaseoPro",
    note: "iGaming & digital marketing platform",
    description:
      "Built end-to-end as a full-stack web platform with a CMS for an iGaming and digital marketing agency.",
    category: "client",
    highlights: [
      "Developed end-to-end frontend pages and backend CMS workflows so the team can manage content independently.",
      "Built responsive, scalable marketing pages focused on fast performance and clear lead capture.",
    ],
    href: "https://caseopro.vercel.app/",
    image: "/caseopro-preview.webp",
    logo: "/caseopro-logo.svg",
  },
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
