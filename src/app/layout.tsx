import type { Metadata } from "next";
import { Geist_Mono, Inter, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import { ThemeProvider, themeInitScript } from "@/components/theme/ThemeProvider";
import { ToastProvider } from "@/components/ui/Toast";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ergrow Technology Solutions",
    template: "%s | Ergrow Technology Solutions",
  },
  description:
    "Solusi MEP, maintenance, IoT, dan engineering untuk kebutuhan industri & komersial. Dari desain hingga implementasi—rapi, aman, dan terukur.",
  applicationName: "Ergrow Technology Solutions",
  keywords: [
    "MEP",
    "Mechanical Electrical Plumbing",
    "Reparasi",
    "Maintenance",
    "IoT",
    "Internet of Things",
    "Smart Building",
    "Engineering",
    "Desain Engineering",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: "Ergrow Technology Solutions",
    description:
      "Solusi MEP, maintenance, IoT, dan engineering untuk kebutuhan industri & komersial.",
    siteName: "Ergrow Technology Solutions",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${geistMono.variable} antialiased`}
      >
        <Script
          id="ergrow-theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
        <ThemeProvider>
          <ToastProvider>{children}</ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
