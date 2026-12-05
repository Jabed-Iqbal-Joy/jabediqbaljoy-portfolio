import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { profile, siteUrl } from "@/data/profile";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const title = `${profile.name} — ${profile.title}`;
const description = `${profile.name} (${profile.nickname}) is a ${profile.title} in ${profile.location}, working with Java Spring Boot, PostgreSQL, Redis, Kafka and RabbitMQ. Competitive programmer and mentor.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.name, url: siteUrl }],
  keywords: [
    profile.name,
    profile.nickname,
    "Backend Software Engineer",
    "Java",
    "Spring Boot",
    "Competitive Programming",
    "Dhaka",
    "Bangladesh",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    title,
    description,
    images: [{ url: profile.avatarUrl, width: 600, height: 600, alt: profile.name }],
  },
  twitter: { card: "summary", title, description, images: [profile.avatarUrl] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F5F7" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0B0D" },
  ],
};

// Runs before paint: applies the saved theme, or the system preference, so there is no flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}if(t==='dark')document.documentElement.classList.add('dark')}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
