import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/layout/route-placeholder";

export const metadata: Metadata = {
  title: "Favorites | Utilo",
};

export default function FavoritesPage() {
  return (
    <RoutePlaceholder
      title="Favorites"
      description="Favorites are currently in development. Once available, your saved tools will appear here."
      backHref="/"
      backLabel="Back to home"
    />
  );
}
