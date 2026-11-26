import type { Metadata } from "next";
import { Jost, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ola Emmanuel Gomise — Full-Stack Web Developer",
  description:
    "Full-Stack Web Developer & Digital Professional based in Jos, Nigeria. I build functional digital experiences, database-driven web applications, and AI-powered systems.",
  keywords: [
    "full stack developer", "web developer", "PHP developer",
    "Python developer", "WordPress developer", "Jos Nigeria",
    "Plateau State", "Ola Emmanuel Gomise",
  ],
  authors: [{ name: "Ola Emmanuel Gomise" }],
  creator: "Ola Emmanuel Gomise",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ola Emmanuel Gomise",
    title: "Ola Emmanuel Gomise — Full-Stack Web Developer",
    description: "Full-Stack Web Developer & Digital Professional based in Jos, Nigeria.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${jost.variable} ${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans min-h-screen flex flex-col overflow-x-hidden">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
