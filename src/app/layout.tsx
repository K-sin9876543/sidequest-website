import type { Metadata } from "next";
import { Russo_One, DM_Sans } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PostHogProvider from "@/components/analytics/PostHogProvider";
import PostHogPageView from "@/components/analytics/PostHogPageView";

// Display font: Russo One. Bebas Neue (tall/narrow, classic club-flyer look) was the
// runner-up — keep in mind if Russo One ever feels too sci-fi for a section.
const heading = Russo_One({
  variable: "--font-heading",
  weight: "400",
  subsets: ["latin"],
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SideQuest — Your Campus Side Quest Starts Here",
  description:
    "Student-led events, chapter takeovers, and unforgettable college nights across California. Founded at UC Riverside, expanding campus by campus.",
  metadataBase: new URL("https://sidequest.example.com"),
  openGraph: {
    title: "SideQuest",
    description: "Student-led events and campus chapters across California.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col font-sans antialiased bg-sq-black" suppressHydrationWarning>
        <PostHogProvider>
          <Suspense fallback={null}>
            <PostHogPageView />
          </Suspense>
          <div className="grain-overlay" aria-hidden="true" />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </PostHogProvider>
      </body>
    </html>
  );
}
