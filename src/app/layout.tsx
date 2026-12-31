import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("yohan-portfolio-theme");
    var root = document.documentElement;
    if (stored === "light") {
      root.classList.remove("dark");
    } else {
      root.classList.add("dark");
    }
  } catch (_) {}
})();
`;

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      "https://portfolio-sigma-six-ewox3oqysf.vercel.app"
  ),
  title: {
    default: portfolioData.profile.siteTitle,
    template: `%s | ${portfolioData.profile.name}`,
  },
  description: portfolioData.profile.siteDescription,
  keywords: [
    "Yohan Madusanka",
    "Mechanical Engineering Technologist",
    "In-House ERP Developer",
    "Heavy Machinery Fleet Maintenance",
    "Lean Six Sigma",
    "SolidWorks",
    "SolidWorks FEA",
    "AutoCAD",
    "WorkshopOne",
    "Fuel System V2",
    "Sri Lanka",
  ],
  authors: [{ name: portfolioData.profile.name }],
  creator: portfolioData.profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: `${portfolioData.profile.name} — Portfolio`,
    title: portfolioData.profile.siteTitle,
    description: portfolioData.profile.siteDescription,
    images: [
      {
        url: "/images/og-preview.png",
        width: 1200,
        height: 630,
        alt: "Yohan Madusanka — Mechanical Engineering Technologist & In-House ERP Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioData.profile.siteTitle,
    description: portfolioData.profile.siteDescription,
    images: ["/images/og-preview.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090B" },
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${jetbrainsMono.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
