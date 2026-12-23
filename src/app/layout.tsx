import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TermiusCanvasBackground } from "@/components/ui/TermiusCanvasBackground";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MusicToggleButton } from "@/components/portfolio/MusicToggleButton";
import { ThemeProvider } from "@/context/ThemeContext";
import { APP_NAME, APP_ROLE } from "@/lib/constants";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Environment-driven canonical production domain (populated only when verified domain is supplied)
const verifiedSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(verifiedSiteUrl ? { metadataBase: new URL(verifiedSiteUrl) } : {}),
  title: {
    template: `%s | ${APP_NAME}`,
    default: `${APP_NAME} | ${APP_ROLE}`,
  },
  description:
    "Termius — Full Stack Developer portfolio of Rahul Yadav. Specializing in React, Next.js 16, TypeScript, JavaScript, HTML/CSS, REST APIs, Node.js, and relational database systems.",
  keywords: [
    "Termius",
    "Rahul Yadav",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "JavaScript",
    "HTML5",
    "CSS3",
    "REST APIs",
    "Node.js",
    "MySQL",
    "Prisma ORM",
    "WorkComposer",
    "Space Explorer",
    "Developer Portfolio",
  ],
  authors: [{ name: "Rahul Yadav" }],
  creator: "Rahul Yadav",
  openGraph: {
    type: "website",
    locale: "en_US",
    ...(verifiedSiteUrl ? { url: verifiedSiteUrl } : {}),
    siteName: APP_NAME,
    title: `${APP_NAME} | ${APP_ROLE}`,
    description:
      "Explore modern full-stack web applications, interactive UI experiences, and production REST APIs on Termius.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${APP_NAME} | ${APP_ROLE}`,
    description:
      "Termius — Full Stack Developer portfolio specializing in React, Next.js 16, TypeScript, REST APIs, and database engineering.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col dark:bg-[#030712] bg-slate-50 dark:text-slate-100 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white relative transition-colors duration-200">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('portfolio-theme');var t=s==='light'?'light':'dark';var r=document.documentElement;if(t==='light'){r.classList.remove('dark');r.classList.add('light');}else{r.classList.remove('light');r.classList.add('dark');}r.setAttribute('data-theme',t);r.style.colorScheme=t;}catch(e){}})();`,
          }}
        />
        <ThemeProvider>
          <TermiusCanvasBackground />
          <Suspense
            fallback={
              <header className="sticky top-0 z-40 w-full h-18 border-b dark:border-white/[0.08] border-slate-200/80 dark:bg-[#030712]/80 bg-white/80 backdrop-blur-xl" />
            }
          >
            <Navbar />
          </Suspense>
          <main className="flex-1 w-full relative z-10 flex flex-col">
            {children}
          </main>
          <Footer />
          <Suspense fallback={null}>
            <MusicToggleButton />
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}
