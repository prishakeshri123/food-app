import { useMemo, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useCartStore } from "../store/cartStore";
import { theme } from "../theme/theme";
import { formatPrice, getCartTotal, getPriceValue } from "../utils/price";

export default function CheckoutScreen({ navigation }: any) {
  const cartItemsById = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const cartItems = useMemo(
    () => Object.values(cartItemsById),
    [cartItemsById],
  );
  const totalAmount = getCartTotal(cartItems);
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const isAddressReady =
    address.trim().length > 0 && phoneNumber.trim().length > 0;

  const handlePlaceOrder = () => {
    if (!isAddressReady) return;

    navigation.navigate("Payment", {
      totalAmount,
      address,
      phoneNumber,
      landmark,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Checkout</Text>
      <Text style={styles.subtitle}>Add delivery details for your order</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Delivery address</Text>
        <TextInput
          style={[styles.input, styles.addressInput]}
          multiline
          placeholder="House number, street, area"
          value={address}
          onChangeText={setAddress}
          textAlignVertical="top"
        />
        <TextInput
          style={styles.input}
          placeholder="Landmark optional"
          value={landmark}
          onChangeText={setLandmark}
        />
        <TextInput
          style={styles.input}
          keyboardType="phone-pad"
          placeholder="Phone number"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Order summary</Text>
        <FlatList
          data={cartItems}
          keyExtractor={(item) => item.foodItem.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={styles.summaryRow}>
              <Text style={styles.summaryItem}>
                {item.quantity} x {item.foodItem.name}
              </Text>
              <Text style={styles.summaryPrice}>
                {formatPrice(
                  item.quantity * getPriceValue(item.foodItem.price),
                )}
              </Text>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Cart is empty.</Text>
          }
        />
      </View>

      {cartItems.length > 0 && (
        <View style={styles.footer}>
          <View>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalAmount}>{formatPrice(totalAmount)}</Text>
          </View>
          <TouchableOpacity
            style={[
              styles.placeOrderButton,
              !isAddressReady && styles.disabledButton,
            ]}
            disabled={!isAddressReady}
            onPress={handlePlaceOrder}
          >
            <Text style={styles.placeOrderButtonText}>Place order</Text>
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
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 40,
    color: theme.colors.text,
  },
  subtitle: {
    fontSize: 16,
    marginVertical: 20,
    color: theme.colors.muted,
  },
  section: {
    marginBottom: 22,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: theme.colors.text,
    marginBottom: 12,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: theme.colors.text,
    backgroundColor: theme.colors.surface,
    marginBottom: 10,
  },
  addressInput: {
    minHeight: 92,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 14,
    paddingVertical: 8,
  },
  summaryItem: {
    flex: 1,
    fontSize: 14,
    color: theme.colors.muted,
  },
  summaryPrice: {
    fontSize: 14,
    fontWeight: "bold",
    color: theme.colors.text,
  },
  emptyText: {
    fontSize: 15,
    color: theme.colors.muted,
  },
  footer: {
    marginTop: "auto",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  totalLabel: {
    fontSize: 13,
    color: theme.colors.muted,
  },
  totalAmount: {
    marginTop: 2,
    fontSize: 20,
    fontWeight: "bold",
    color: theme.colors.text,
  },
  placeOrderButton: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.primary,
  },
  disabledButton: {
    opacity: 0.5,
  },
  placeOrderButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "bold",
  },
});
