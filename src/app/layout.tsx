import type { Metadata } from "next";
import "./globals.css";
import ClientBody from "./ClientBody";
import Script from "next/script";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: "DevVault - Discover & Share Developer Resources",
  description:
    "A curated collection of tools, libraries, and resources for developers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <Script
          crossOrigin="anonymous"
          src="//unpkg.com/same-runtime/dist/index.global.js"
        />
      </head>
      <body className="antialiased font-sans">
        <ThemeProvider defaultTheme="dark">
          <ClientBody>
            <Header />
            <main className="min-h-[calc(100vh-4rem)] pb-16">{children}</main>
          </ClientBody>
        </ThemeProvider>
      </body>
    </html>
  );
}
