import type { Metadata, Viewport } from "next";
import {
  Preahvihear,
  Plus_Jakarta_Sans,
  Poppins,
} from "next/font/google";
import { Providers } from "@/components/providers";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const preahvihear = Preahvihear({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-preahvihear",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#070708",
};

export const metadata: Metadata = {
  metadataBase: new URL(portfolioData.profile.siteUrl),
  title: {
    default: "Cristian Blanco · Full Stack Developer",
    template: "%s | Cristian Blanco",
  },
  description:
    "Full Stack Developer (Web & Mobile) · Next.js, React Native, TypeScript, Node.js, PostgreSQL.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`dark ${preahvihear.variable} ${plusJakartaSans.variable} ${poppins.variable} antialiased`}
    >
      <body className="min-h-dvh flex flex-col bg-background text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
