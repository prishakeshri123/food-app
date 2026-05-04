import { create } from "zustand";

import type { FoodItem } from "../data/mockFoodItems";
import { getCartKitchenId } from "../utils/cart";

export type CartItem = {
  foodItem: FoodItem;
  quantity: number;
};

type CartState = {
  items: Record<string, CartItem>;
  addItem: (foodItem: FoodItem) => void;
  removeItem: (foodItemId: string) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>((set) => ({
  items: {},
  addItem: (foodItem) =>
    set((state) => {
      const currentItem = state.items[foodItem.id];
      const cartKitchenId = getCartKitchenId(state.items);
      const shouldStartNewCart =
        cartKitchenId !== null && cartKitchenId !== foodItem.kitchenId;
      const nextItems = shouldStartNewCart ? {} : state.items;

      return {
        items: {
          ...nextItems,
          [foodItem.id]: {
            foodItem,
            quantity: currentItem ? currentItem.quantity + 1 : 1,
          },
        },
      };
    }),
  removeItem: (foodItemId) =>
    set((state) => {
      const currentItem = state.items[foodItemId];

      if (!currentItem) return state;

      if (currentItem.quantity === 1) {
        const { [foodItemId]: _removedItem, ...remainingItems } = state.items;
        return { items: remainingItems };
      }

      return {
        items: {
          ...state.items,
          [foodItemId]: {
            ...currentItem,
            quantity: currentItem.quantity - 1,
          },
        },
      };
    }),
  clearCart: () => set({ items: {} }),
}));
