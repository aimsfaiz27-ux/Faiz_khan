import type { Metadata } from "next";
import {
  Anton,
  Bodoni_Moda,
  Bricolage_Grotesque,
  Cormorant_Garamond,
  IBM_Plex_Mono,
  Inter,
  Oswald,
  Playfair_Display,
  Space_Grotesk,
  Syne,
  Unbounded,
} from "next/font/google";
import { SITE_INFO } from "@/lib/constants";
import { MotionStateProvider } from "@/components/system/motion-context";
import { LenisProvider } from "@/components/system/lenis-provider";
import { TransitionProvider } from "@/components/system/transition-context";
import { Preloader } from "@/components/system/preloader";
import { CustomCursor } from "@/components/system/custom-cursor";
import { Navbar } from "@/components/sections/navbar";
import { FurChatbotLoader } from "@/components/chatbot/fur-chatbot-loader";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni-moda",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
  weight: ["400", "500"],
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["500", "700"],
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  display: "swap",
  weight: ["600", "700"],
  style: ["normal", "italic"],
});

const anton = Anton({
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
  weight: "400",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant-garamond",
  display: "swap",
  weight: ["600", "700"],
  style: ["normal", "italic"],
});

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage-grotesque",
  display: "swap",
  weight: ["600", "700", "800"],
});

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  display: "swap",
  weight: ["500", "700"],
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.siteUrl),
  title: "Faiz Khan Software Developer in Karachi",
  description:
    "Personal portfolio of Faiz Khan a Software Developer in Karachi building websites and RAG systems and SaaS products and Ecommerce platforms.",
  openGraph: {
    title: "Faiz Khan Software Developer in Karachi",
    description:
      "Personal portfolio of Faiz Khan a Software Developer in Karachi building websites and RAG systems and SaaS products and Ecommerce platforms.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Faiz Khan Software Developer in Karachi",
    description:
      "Personal portfolio of Faiz Khan a Software Developer in Karachi building websites and RAG systems and SaaS products and Ecommerce platforms.",
  },
};

const PRELOADER_CHECK_SCRIPT = `
try {
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.sessionStorage.getItem('faiz_preloader_seen') === '1' || rm) {
    document.documentElement.setAttribute('data-skip-preloader', 'true');
  }
  if (!rm && (window.location.pathname === '/' || window.location.pathname === '/motion')) {
    document.documentElement.setAttribute('data-hide-header', 'true');
  }
} catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVars = [
    bodoniModa.variable,
    inter.variable,
    ibmPlexMono.variable,
    syne.variable,
    spaceGrotesk.variable,
    playfairDisplay.variable,
    anton.variable,
    cormorantGaramond.variable,
    bricolageGrotesque.variable,
    unbounded.variable,
    oswald.variable,
  ].join(" ");

  return (
    <html lang="en" suppressHydrationWarning className={fontVars}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRELOADER_CHECK_SCRIPT }} />
      </head>
      <body className="bg-[#F3F0EB] font-sans text-[#1F1F1D] antialiased">
        <MotionStateProvider>
          <LenisProvider>
            <TransitionProvider>
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[150] focus:border focus:border-[#0D0F0E] focus:bg-[#A68A73] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:text-[#0D0F0E]"
              >
                Skip to main content
              </a>
              <Preloader />
              <CustomCursor />
              <Navbar />
              {children}
              <FurChatbotLoader />
            </TransitionProvider>
          </LenisProvider>
        </MotionStateProvider>
      </body>
    </html>
  );
}
