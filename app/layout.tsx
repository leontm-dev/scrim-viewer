import type { ReactNode } from "react";
import { Geist, Inter } from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import "./globals.css";
import { cn } from "@/lib/utils";

const geistHeading = Geist({subsets:['latin'],variable:'--font-heading'});

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="de"
      className={cn("dark", "font-sans", inter.variable, geistHeading.variable)}
      suppressHydrationWarning
    >
      <body className="font-sans">
        <NuqsAdapter>{children}</NuqsAdapter>
      </body>
    </html>
  );
}
