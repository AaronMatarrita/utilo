"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { PageBreadcrumbs } from "@/components/layout/page-breadcrumbs";
import { SidebarNavigation } from "@/components/layout/sidebar-navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { FavoritesStorageNotice } from "@/components/favorites/favorites-storage-notice";

export function ApplicationShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";

  return (
    <div className="flex min-h-dvh">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-card focus:px-4 focus:py-3 focus:text-foreground"
      >
        Skip to content
      </a>

      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 self-start border-r border-sidebar-border lg:block">
        <SidebarNavigation pathname={pathname} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 shrink-0 border-b bg-background">
          <div className="mx-auto flex h-[4.5rem] w-full max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
            <MobileNavigation pathname={pathname} />
            <PageBreadcrumbs pathname={pathname} />
            <div className="shrink-0">
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main
          id="main-content"
          tabIndex={-1}
          className="min-w-0 flex-1 scroll-mt-20"
        >
          <div className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-6 sm:py-10 lg:px-8">
            <FavoritesStorageNotice />
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
