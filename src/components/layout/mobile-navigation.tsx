"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SidebarNavigation } from "@/components/layout/sidebar-navigation";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function MobileNavigation({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    const onHistoryChange = () => setOpen(false);

    desktop.addEventListener("change", onResize);
    window.addEventListener("popstate", onHistoryChange);
    return () => {
      desktop.removeEventListener("change", onResize);
      window.removeEventListener("popstate", onHistoryChange);
    };
  }, []);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon-lg"
          className="lg:hidden"
          aria-label="Open navigation"
        >
          <Menu aria-hidden="true" className="size-6" strokeWidth={1.8} />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        showCloseButton={false}
        className="w-72 max-w-[90vw] gap-0 bg-sidebar p-0 sm:max-w-72"
      >
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        <SheetDescription className="sr-only">
          Navigate to all tools, favorites or a category.
        </SheetDescription>
        <SidebarNavigation
          pathname={pathname}
          onNavigate={() => setOpen(false)}
          headerAction={
            <SheetClose asChild>
              <Button
                variant="ghost"
                size="icon-lg"
                aria-label="Close navigation"
                className="-mr-2"
              >
                <X aria-hidden="true" className="size-5" strokeWidth={1.8} />
              </Button>
            </SheetClose>
          }
        />
      </SheetContent>
    </Sheet>
  );
}
