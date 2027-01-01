"use client";

import { CircleAlert } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useFavorites } from "@/components/favorites/favorites-provider";

export function FavoritesStorageNotice() {
  const { status } = useFavorites();
  if (status !== "unavailable") return null;

  return (
    <Alert variant="warning" className="mb-6">
      <CircleAlert aria-hidden="true" />
      <AlertDescription>
        Local storage is unavailable. Your favorites will be kept for this
        session.
      </AlertDescription>
    </Alert>
  );
}
