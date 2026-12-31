import type { Metadata } from "next";
import { FavoriteTools } from "@/components/favorites/favorite-tools";

export const metadata: Metadata = {
  title: "Favorites | Utilo",
};

export default function FavoritesPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h1 className="text-page sm:text-display">Favorites</h1>
        <p className="text-body max-w-2xl text-muted-foreground">
          Keep your go-to tools in one place. Your favorites are stored on this
          device.
        </p>
      </div>
      <FavoriteTools />
    </div>
  );
}
