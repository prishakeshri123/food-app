import type { CartItem } from "../store/cartStore";

export function getCartKitchenId(items: Record<string, CartItem>) {
  return Object.values(items)[0]?.foodItem.kitchenId ?? null;
}
