import type { ReactNode } from "react";
import { Geist } from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="de"
      className={`dark ${sans.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans">
        <NuqsAdapter>{children}</NuqsAdapter>
      </body>
    </html>
  );
}
