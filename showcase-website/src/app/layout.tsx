import type { Metadata, Viewport } from "next";
import { Rubik, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { CookieConsent } from "@/components/CookieConsent";
import { GoogleAnalytic } from "@/components/GoogleAnalytic";


const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EPF Projets - Innovation & Excellence",
  description: "Junior-Entreprise spécialisée dans le développement web, mobile et l'innovation technologique. Experts en création de solutions digitales sur mesure.",
  icons: {
    icon: [
      {
        url: "/EPF_Projets_Logo.svg",
        type: "image/svg+xml",
      }
    ],
    shortcut: "/EPF_Projets_Logo.svg",
    apple: "/EPF_Projets_Logo.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  minimumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${rubik.variable} ${geistMono.variable} antialiased font-rubik`}>
        <ThemeProvider>
          {children}
          <GoogleAnalytic /> 
          <CookieConsent />
        </ThemeProvider>
      </body>
    </html>
  );
}
