import React, { useMemo } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import ScreenHeader from "../components/ScreenHeader";
import { useCartStore } from "../store/cartStore";
import { theme } from "../theme/theme";
import { getCartKitchenId } from "../utils/cart";
import { findKitchenById } from "../utils/findKitchenById";
import { formatPrice, getCartTotal } from "../utils/price";

export default function CartScreen({ navigation }: any) {
  const cartItemsById = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);

  const cartItems = useMemo(
    () => Object.values(cartItemsById),
    [cartItemsById],
  );
  const totalAmount = getCartTotal(cartItems);

  const kitchenId = getCartKitchenId(cartItemsById);
  const kitchen = kitchenId ? findKitchenById(kitchenId) : null;

  const deliveryFee = cartItems.length > 0 ? 30 : 0;
  const grandTotal = totalAmount + deliveryFee;

  return (
    <View style={styles.container}>
      {/* HERO */}
      <ScreenHeader
        title={kitchen?.name || "Your Cart"}
        meta={
          kitchen ? `${kitchen.cuisine} • ${kitchen.deliveryTime}` : undefined
        }
        subtitle="Review your order before checkout"
      />

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.foodItem.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.cartCard}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.foodItem.name}</Text>
              <Text style={styles.itemPrice}>{item.foodItem.price}</Text>
            </View>

            <View style={styles.quantityControl}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => removeItem(item.foodItem.id)}
              >
                <Text style={styles.quantityButtonText}>-</Text>
              </TouchableOpacity>

              <Text style={styles.quantityText}>{item.quantity}</Text>

              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => addItem(item.foodItem)}
              >
                <Text style={styles.quantityButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>Your cart is empty 🍽️</Text>
            <Text style={styles.emptySubtitle}>
              Add items from a kitchen to get started
            </Text>

            <TouchableOpacity
              style={styles.browseButton}
              onPress={() => navigation.navigate("Home")}
            >
              <Text style={styles.browseButtonText}>Browse Kitchens</Text>
            </TouchableOpacity>
          </View>
        }
      />

      {cartItems.length > 0 && (
        <View style={styles.footer}>
          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Item total</Text>
            <Text style={styles.billValue}>{formatPrice(totalAmount)}</Text>
          </View>

          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Delivery fee</Text>
            <Text style={styles.billValue}>{formatPrice(deliveryFee)}</Text>
          </View>

          <View style={styles.billDivider} />

          <View style={styles.billRow}>
            <Text style={styles.totalLabel}>Grand Total</Text>
            <Text style={styles.totalAmount}>{formatPrice(grandTotal)}</Text>
          </View>

          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={() => navigation.navigate("Checkout")}
          >
            <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
          </TouchableOpacity>
        </View>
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

  heroTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  heroMeta: {
    marginTop: 6,
    fontSize: 13,
    color: theme.colors.muted,
  },

  heroSub: {
    marginTop: 10,
    fontSize: 12,
    fontWeight: "600",
    color: theme.colors.primary,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  subtitle: {
    fontSize: 14,
    marginTop: 6,
    color: theme.colors.muted,
  },

  listContent: {
    paddingBottom: 28,
  },

  cartCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: 12,
    backgroundColor: theme.colors.surface,
  },

  itemInfo: {
    flex: 1,
  },

  itemName: {
    fontSize: 16,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  itemPrice: {
    marginTop: 4,
    fontSize: 14,
    color: theme.colors.muted,
  },

  quantityControl: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
    overflow: "hidden",
  },

  quantityButton: {
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.primarySoft,
  },

  quantityButtonText: {
    fontSize: 20,
    fontWeight: "bold",
    color: theme.colors.primary,
  },

  quantityText: {
    minWidth: 32,
    textAlign: "center",
    fontSize: 15,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  footer: {
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },

  billRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  billLabel: {
    color: theme.colors.muted,
  },

  billValue: {
    color: theme.colors.text,
  },

  billDivider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: 10,
  },

  totalLabel: {
    fontSize: 13,
    color: theme.colors.muted,
  },

  totalAmount: {
    fontSize: 20,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  checkoutButton: {
    marginTop: 14,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.primary,
  },

  checkoutButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "bold",
    textAlign: "center",
  },

  emptyContainer: {
    alignItems: "center",
    marginTop: 60,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  emptySubtitle: {
    marginTop: 6,
    fontSize: 14,
    color: theme.colors.muted,
  },

  browseButton: {
    marginTop: 20,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.primary,
  },

  browseButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
