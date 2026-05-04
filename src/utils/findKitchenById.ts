import { KITCHENS_BY_CITY } from "../data/mockKitchens";

export function findKitchenById(kitchenId: string) {
  return Object.values(KITCHENS_BY_CITY)
    .flat()
    .find((kitchen) => kitchen.id === kitchenId);
}
