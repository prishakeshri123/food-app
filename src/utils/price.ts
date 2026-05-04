import type { CartItem } from "../store/cartStore";

export function getPriceValue(price: string) {
  return Number(price.replace(/[^0-9.]/g, ""));
}

export function formatPrice(value: number) {
  return `Rs ${value}`;
}

export function getCartTotal(cartItems: CartItem[]) {
  return cartItems.reduce(
    (total, item) => total + getPriceValue(item.foodItem.price) * item.quantity,
    0,
  );
}
