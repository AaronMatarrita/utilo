import { Fragment } from "react";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { getBreadcrumbs } from "@/config/navigation";

export function PageBreadcrumbs({ pathname }: { pathname: string }) {
  const breadcrumbs = getBreadcrumbs(pathname);

  return (
    <Breadcrumb className="min-w-0 flex-1" aria-label="Breadcrumb">
      <BreadcrumbList className="min-w-0 flex-nowrap gap-1.5 sm:gap-2">
        {breadcrumbs.map((item, index) => {
          if (index === breadcrumbs.length - 1) {
            return (
              <BreadcrumbItem key={item.href} className="min-w-0">
                <BreadcrumbPage
                  className="truncate font-medium"
                  title={item.label}
                >
                  {item.label}
                </BreadcrumbPage>
              </BreadcrumbItem>
            );
          }

          return (
            <Fragment key={item.href}>
              <BreadcrumbItem className="hidden shrink-0 sm:inline-flex">
                <BreadcrumbLink asChild className="rounded-sm">
                  <Link href={item.href}>{item.label}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden shrink-0 sm:block" />
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
