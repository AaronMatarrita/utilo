import Link from "next/link";
import { LayoutGrid, ShieldCheck, Star, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { catalogIcons } from "@/components/catalog/catalog-icons";
import { Button } from "@/components/ui/button";
import {
  categoryNavigation,
  navigationCurrent,
  overviewNavigation,
  type NavigationLink,
} from "@/config/navigation";
import { cn } from "@/lib/utils";

type SidebarNavigationProps = {
  pathname: string;
  onNavigate?: () => void;
  headerAction?: ReactNode;
};

type NavigationItemProps = {
  item: NavigationLink;
  icon: LucideIcon;
  pathname: string;
  onNavigate?: () => void;
};

function NavigationItem({
  item,
  icon: Icon,
  pathname,
  onNavigate,
}: NavigationItemProps) {
  const current = navigationCurrent(pathname, item.href);

  return (
    <li>
      <Button
        asChild
        variant="ghost"
        className={cn(
          "h-11 w-full justify-start gap-3 px-3 text-base font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
          current && "bg-sidebar-accent text-sidebar-accent-foreground",
        )}
      >
        <Link href={item.href} aria-current={current} onClick={onNavigate}>
          <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
          {item.label}
        </Link>
      </Button>
    </li>
  );
}

export function SidebarNavigation({
  pathname,
  onNavigate,
  headerAction,
}: SidebarNavigationProps) {
  return (
    <div className="flex h-full min-h-0 flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-[4.5rem] shrink-0 items-center justify-between gap-2 border-b border-sidebar-border px-6">
        <Link
          href="/"
          onClick={onNavigate}
          className="font-heading text-section rounded-sm font-bold tracking-tight"
        >
          Utilo
        </Link>
        {headerAction}
      </div>

      <nav
        aria-label="Primary navigation"
        className="min-h-0 flex-1 space-y-8 overflow-y-auto px-3 py-6"
      >
        <div className="space-y-2">
          <p className="px-3 text-sm font-semibold">Overview</p>
          <ul className="space-y-1">
            <NavigationItem
              item={overviewNavigation.allTools}
              icon={LayoutGrid}
              pathname={pathname}
              onNavigate={onNavigate}
            />
            <NavigationItem
              item={overviewNavigation.favorites}
              icon={Star}
              pathname={pathname}
              onNavigate={onNavigate}
            />
          </ul>
        </div>

        <div className="space-y-2">
          <p className="px-3 text-sm font-semibold">Categories</p>
          <ul className="space-y-1">
            {categoryNavigation.map((item) => (
              <NavigationItem
                key={item.id}
                item={item}
                icon={catalogIcons[item.icon]}
                pathname={pathname}
                onNavigate={onNavigate}
              />
            ))}
          </ul>
        </div>
      </nav>

      <div className="flex shrink-0 items-center gap-2 border-t border-sidebar-border px-5 py-5 text-caption text-muted-foreground">
        <ShieldCheck
          aria-hidden="true"
          className="size-5 shrink-0 text-success-foreground"
          strokeWidth={1.8}
        />
        <span>Processed on your device</span>
      </div>
    </div>
  );
}
