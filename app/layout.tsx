import type { Metadata, Viewport } from "next";
import { Anek_Gurmukhi, Figtree } from "next/font/google";
import "./globals.css";
import { SITE_URL, site } from "@/data/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { ScrollMotion } from "@/components/motion/ScrollMotion";

// Display: Anek Gurmukhi (condensed signage feel). Same family, loaded as two instances:
// Latin glyphs are preloaded (every heading uses them); Gurmukhi glyphs are only used by the
// short Punjabi taglines, so they load lazily and never compete with the critical path.
const anek = Anek_Gurmukhi({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-anek",
  display: "swap",
});
const anekPa = Anek_Gurmukhi({
  subsets: ["gurmukhi"],
  axes: ["wdth"],
  variable: "--font-anek-pa",
  display: "swap",
  preload: false,
});

// Body: warm, highly legible.
const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name} | Taxi Service in Ludhiana`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  // large image previews and full snippets in Google results
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = {
  themeColor: "#17191E",
  width: "device-width",
  initialScale: 1,
};

// Runs before first paint: lets CSS pre-hide elements that GSAP will reveal (no flash).
// Safety net: if GSAP has not started within 3 s, show everything again.
const motionBootstrap = `(function(d){d.classList.add("motion-ok");setTimeout(function(){if(!d.classList.contains("gsap-ready"))d.classList.remove("motion-ok")},3000)})(document.documentElement)`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${anek.variable} ${anekPa.variable} ${figtree.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
        <script dangerouslySetInnerHTML={{ __html: motionBootstrap }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-sarson focus:px-4 focus:py-3 focus:font-bold focus:text-asphalt"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingActions />
        <ScrollMotion />
      </body>
    </html>
  );
}
