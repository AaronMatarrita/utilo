import { RoutePlaceholder } from "@/components/layout/route-placeholder";

export default function NotFound() {
  return (
    <RoutePlaceholder
      title="Page not found"
      description="The requested page is unavailable."
      backHref="/"
      backLabel="Back to home"
    />
  );
}
