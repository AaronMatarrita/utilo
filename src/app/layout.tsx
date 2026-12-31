import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/instrument-sans";
import "@fontsource/ibm-plex-mono/400.css";
import { ApplicationShell } from "@/components/layout/application-shell";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

export const metadata: Metadata = {
  title: "Utilo | Everyday Digital Tools",
  description:
    "Privacy-first everyday digital tools. Currently in development.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <TooltipProvider delayDuration={300}>
            <ApplicationShell>{children}</ApplicationShell>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
