import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import FoodItemList from "../components/FoodItemList";
import ScreenHeader from "../components/ScreenHeader";
import { FOOD_ITEMS_BY_KITCHEN } from "../data/mockFoodItems";
import { useCartStore } from "../store/cartStore";
import { theme } from "../theme/theme";
import { findKitchenById } from "../utils/findKitchenById";

export default function KitchenMenuScreen({ navigation, route }: any) {
  const { kitchenId } = route.params;
  const kitchen = findKitchenById(kitchenId);
  const foodItems = FOOD_ITEMS_BY_KITCHEN[kitchenId] ?? [];
  const cartItems = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);

  const quantities = foodItems.reduce<Record<string, number>>(
    (result, item) => {
      result[item.id] = cartItems[item.id]?.quantity ?? 0;
      return result;
    },
    {},
  );
  const totalSelectedItems = Object.values(cartItems).reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <View style={styles.container}>
      <ScreenHeader
        title={kitchen?.name || "Your favorite Kitchen"}
        meta={
          kitchen ? `${kitchen.cuisine} • ${kitchen.deliveryTime}` : undefined
        }
        subtitle="Delivering fresh & hot"
      />

      <FoodItemList
        foodItems={foodItems}
        quantities={quantities}
        onIncrement={addItem}
        onDecrement={(foodItem) => removeItem(foodItem.id)}
      />

      {totalSelectedItems > 0 && (
        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => navigation.navigate("Cart")}
        >
          <Text style={styles.cartButtonText}>
            View cart ({totalSelectedItems})
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.page,
    backgroundColor: theme.colors.background,
  },
  hero: {
    padding: 18,
    borderRadius: theme.radius.lg,
    marginBottom: 18,
    backgroundColor: theme.colors.surfaceWarm,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: theme.colors.text,
  },
  subtitle: {
    fontSize: 16,
    marginTop: 10,
    color: theme.colors.muted,
  },
  cartButton: {
    position: "absolute",
    right: 20,
    bottom: 20,
    left: 20,
    padding: 16,
    borderRadius: theme.radius.lg,
    alignItems: "center",
    backgroundColor: theme.colors.primary,
    shadowColor: theme.colors.shadow,
    shadowOpacity: 0.22,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  cartButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
