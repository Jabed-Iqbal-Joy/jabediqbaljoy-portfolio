/**
 * All site content lives here. Edit this file to update the portfolio.
 */

export type SocialKind = "github" | "x" | "linkedin" | "medium";

export type SkillIcon =
  | "openjdk"
  | "springboot"
  | "javascript"
  | "typescript"
  | "nodedotjs"
  | "nextdotjs"
  | "nestjs"
  | "mysql"
  | "postgresql"
  | "redis"
  | "rabbitmq"
  | "apachekafka"
  | "docker"
  | "git"
  | "cplusplus";

export interface Skill {
  name: string;
  icon: SkillIcon;
}

export interface TimelineItem {
  title: string;
  org: string;
  period: string;
  /** Either bullet points or plain paragraphs. */
  bullets?: string[];
  paragraphs?: string[];
  tags?: string[];
}

export interface Contest {
  name: string;
  /** Rank number shown in the badge. Omit for a code icon (online judges). */
  rank?: number;
  description: string;
  tags: string[];
  footerLabel: string;
  footerValue?: string;
  url?: string;
}

export type ProjectIcon = "package" | "server" | "code" | "globe";

export interface ImageAsset {
  /** Path under /public, e.g. "/projects/paperco-erp/dashboard.png". */
  path: string;
  alt: string;
}

export type ProjectScreenshot = ImageAsset;

export interface Project {
  title: string;
  subtitle: string;
  icon: ProjectIcon;
  /** Small pills on the right of the header, e.g. "Part-time". */
  badges: string[];
  description: string;
  tech: string[];
  /** Shown with a lock icon in the card footer. */
  privateNote?: string;
  /** Adds a "Request demo" mailto button with this subject. */
  demoRequestSubject?: string;
  githubUrl?: string;
  liveUrl?: string;
  videoUrl?: string;
  /** Leave empty to hide the gallery. */
  screenshots: ProjectScreenshot[];
}

export interface Award {
  title: string;
  org: string;
  date: string;
  description: string;
  /** Certificate image under /public, opened enlarged by "View certificate". */
  certificate?: ImageAsset;
  /** Link to a post or page about the award. */
  url?: string;
}

export interface Profile {
  name: string;
  nickname: string;
  initials: string;
  /** Square photo under /public. If the file is missing, the initials are shown. */
  avatarUrl: string;
  title: string;
  /** Phrases typed in turn under the name. The first should be your title. */
  roles: string[];
  location: string;
  email: string;
  /** Shown as written. */
  phone: string;
  /** Used for tel: links. */
  phoneHref: string;
  summary: string;
  openToWork: boolean;
  /** Path under /public. The file downloads as resumeFileName. */
  resumeUrl: string;
  resumeFileName: string;
  /** Fill in these URLs. Empty strings hide the icon. */
  socials: Record<SocialKind, string>;
  skills: Skill[];
  experience: TimelineItem[];
  projects: Project[];
  education: TimelineItem[];
  contests: Contest[];
  awards: Award[];
}

export const profile: Profile = {
  name: "Jabed Iqbal Joy",
  nickname: "Joy",
  initials: "JJ",
  avatarUrl: "/profile.jpg",
  title: "Backend Software Engineer",
  roles: [
    "Backend Software Engineer",
    "Java & Spring Boot Developer",
    "Competitive Programmer",
    "CP Mentor & Trainer",
  ],
  location: "Dhaka, Bangladesh",
  email: "jjabediqbaljoy@gmail.com",
  phone: "+880 1837 844828",
  phoneHref: "+8801837844828",
  summary:
    "Backend Software Engineer at Rokomari.com with experience building notification systems, vendor APIs, courier integrations and campaign tooling using Java Spring Boot, PostgreSQL, Redis, Kafka and RabbitMQ. Strong problem solver with 2000+ problems solved on online judges and a Codeforces peak rating of 1561. Mentor and former teaching assistant in competitive programming.",
  openToWork: true,
  resumeUrl: "/Jabed-Iqbal-Joy-Resume.pdf",
  resumeFileName: "Jabed-Iqbal-Joy-Resume.pdf",

  socials: {
    github: "https://github.com/Jabed-Iqbal-Joy",
    x: "", // add your X profile URL
    linkedin: "https://www.linkedin.com/in/jabed-iqbal-joy/",
    medium: "", // add your Medium profile URL
  },

  skills: [
    { name: "Java", icon: "openjdk" },
    { name: "Spring Boot", icon: "springboot" },
    { name: "JavaScript", icon: "javascript" },
    { name: "TypeScript", icon: "typescript" },
    { name: "Node.js", icon: "nodedotjs" },
    { name: "Next.js", icon: "nextdotjs" },
    { name: "NestJS", icon: "nestjs" },
    { name: "MySQL", icon: "mysql" },
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "Redis", icon: "redis" },
    { name: "RabbitMQ", icon: "rabbitmq" },
    { name: "Kafka", icon: "apachekafka" },
    { name: "Docker", icon: "docker" },
    { name: "Git", icon: "git" },
    { name: "C++", icon: "cplusplus" },
  ],

  experience: [
    {
      title: "Junior Software Engineer (Backend)",
      org: "Rokomari.com · Dhaka",
      period: "July 2024 - Present",
      bullets: [
        "Built an automated notification system across SMS, email and push channels, increasing repeat customer sales by 20%.",
        "Designed reusable event triggers based on custom criteria, reducing manual marketing effort and improving scalability.",
        "Streamlined marketing campaign tracking, improving team efficiency by 20–30% and enabling data-driven decisions.",
        "Built a scalable API integration for vendors to manage product updates and place orders, reducing errors.",
        "Integrated third-party courier APIs for real-time delivery tracking and customer updates.",
        "Led features for seasonal promotions and custom events, boosting engagement during Eid and other holidays.",
        "Optimized internal reporting and query performance, significantly reducing processing times.",
        "Mentored interns and worked with product and marketing teams to turn customer needs into technical requirements.",
      ],
      tags: ["Java Spring Boot", "MySQL", "PostgreSQL", "Next.js", "Redis", "RabbitMQ", "Kafka"],
    },
    {
      title: "Competitive Programming Instructor and Mentor",
      org: "IIUC Competitive Programming Society",
      period: "Jan 2022 - Present",
      paragraphs: [
        "Training and mentoring students in competitive programming. Served as Bootcamp Secretary from July to December 2023.",
      ],
    },
    {
      title: "Teaching Assistant",
      org: "International Islamic University Chittagong",
      period: "Jan 2022 - Dec 2023",
      paragraphs: ["Courses: Data Structure, C Programming, Competitive Programming I and II."],
    },
  ],

  projects: [
    {
      title: "PaperCo ERP",
      subtitle: "Manufacturing & Export ERP System",
      icon: "package",
      badges: ["Part-time", "Private repository"],
      description:
        "A full-stack, role-based ERP for an export-oriented paper products manufacturer. It covers the whole order-to-cash and procure-to-pay cycle: bookings, proforma invoices, BOM-driven production, delivery, billing and double-entry accounting.",
      tech: ["Java 25", "Spring Boot 4", "Next.js 16", "TypeScript", "PostgreSQL", "Flyway", "Docker"],
      privateNote: "Private repository. Demo available on request.",
      demoRequestSubject: "PaperCo ERP demo request",
      // Add 4-5 screenshots made from demo-seed data only, e.g.
      // { path: "/projects/paperco-erp/dashboard.png", alt: "PaperCo ERP dashboard" },
      screenshots: [],
    },
  ],

  education: [
    {
      title: "Bachelor of Science in Computer Science and Engineering",
      org: "International Islamic University Chittagong",
      period: "Nov 2019 - Dec 2023",
      paragraphs: [
        "CGPA 3.67 out of 4.00.",
        "Coursework: Data Structures, Algorithms, Databases, Computer Systems, Machine Learning.",
      ],
    },
  ],

  contests: [
    {
      name: "Codeforces",
      description: "Solved 1500+ problems. Highest rating 1561.",
      tags: ["Jabed_Iqbal_Joy", "Online judge"],
      footerLabel: "1500+ solved",
      footerValue: "Max 1561",
      url: "https://codeforces.com/profile/Jabed_Iqbal_Joy",
    },
    {
      name: "CodeChef",
      description: "Solved 65+ problems. Highest rating 1724.",
      tags: ["jabed_iqbal_jo", "Online judge"],
      footerLabel: "65+ solved",
      footerValue: "Max 1724",
      url: "https://www.codechef.com/users/jabed_iqbal_jo",
    },
    {
      name: "LeetCode",
      description: "Solved 100+ problems.",
      tags: ["Jabed_Iqbal_Joy", "Online judge"],
      footerLabel: "100+ solved",
      url: "https://leetcode.com/u/Jabed_Iqbal_Joy/",
    },
    {
      name: "AtCoder",
      description: "Solved 100+ problems.",
      tags: ["Jabed_Iqbal_Joy_", "Online judge"],
      footerLabel: "100+ solved",
      url: "https://atcoder.jp/users/Jabed_Iqbal_Joy_",
    },
    {
      name: "CUET IUPC National 2023",
      rank: 20,
      description: "Onsite programming contest, Bangladesh.",
      tags: ["Onsite", "National"],
      footerLabel: "Placed",
      footerValue: "20th",
      url: "https://toph.co/c/cuet-inter-university-codestorm-1-0/standings",
    },
    {
      name: "CUET IUPC Divisional 2022",
      rank: 16,
      description: "Onsite programming contest among 95 teams.",
      tags: ["Onsite", "Divisional"],
      footerLabel: "Placed",
      footerValue: "16th",
      url: "https://toph.co/c/cuet-cse-fest-2022-inter-university-divisional/standings",
    },
    {
      name: "ICPC Asia Dhaka Regional 2022",
      rank: 56,
      description: "Onsite regional contest, Bangladesh.",
      tags: ["Onsite", "ICPC"],
      footerLabel: "Placed",
      footerValue: "56th",
    },
    {
      name: "NCPC 2023",
      rank: 56,
      description: "Onsite national contest, Bangladesh.",
      tags: ["Onsite", "National"],
      footerLabel: "Placed",
      footerValue: "56th",
      url: "https://bapsoj.org/contests/ncpc-onsite-2023-hosted-by-ju/standings",
    },
    {
      name: "ICPC Asia Dhaka Regional 2023",
      rank: 76,
      description: "Onsite regional contest, Bangladesh.",
      tags: ["Onsite", "ICPC"],
      footerLabel: "Placed",
      footerValue: "76th",
      url: "https://bapsoj.org/contests/icpc-dhaka-regional-site-2023/standings",
    },
  ],

  awards: [
    {
      title: "CP Bootcamp Trainer Award",
      org: "IIUC Competitive Programming Society",
      date: "Dec 2022",
      description: "Recognized for contribution as a trainer in the competitive programming bootcamp.",
    },
    {
      title: "CP Bootcamp Trainer Award",
      org: "IIUC Competitive Programming Society",
      date: "Jul 2023",
      description: "Recognized for contribution as a trainer in the competitive programming bootcamp.",
    },
    {
      title: "CP Bootcamp Trainer Award",
      org: "IIUC Competitive Programming Society",
      date: "Dec 2023",
      description: "Recognized for contribution as a trainer in the competitive programming bootcamp.",
    },
  ],
};

/** Public URL: NEXT_PUBLIC_SITE_URL, else Vercel's production domain, else localhost. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");
