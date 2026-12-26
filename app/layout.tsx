import type { Metadata, Viewport } from "next";
import DocumentLang from "@/components/document-lang";
import { inter } from "@/lib/fonts";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "luxbit",
  description: "Andrija Buzinac gradi luxBit: web razvoj, učenje C#-a i softver s naglaskom na sigurnost.",
  applicationName: "luxbit",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    siteName: "luxbit",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#111111",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark`} suppressHydrationWarning>
      <body className="bg-[#111111] text-zinc-100 antialiased">
        <DocumentLang />
        {children}
      </body>
    </html>
  );
}
