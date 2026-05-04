import { KITCHENS_BY_CITY } from "../data/mockKitchens";

export function getRandomizedKitchens(city: string | null) {
  if (!city) return [];

  return [...(KITCHENS_BY_CITY[city] ?? [])].sort(() => Math.random() - 0.5);
}
