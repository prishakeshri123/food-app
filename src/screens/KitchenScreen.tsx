import React, { useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import CartSwitchModal from "../components/CartSwitchModal";
import KitchenList from "../components/KitchenList";
import LocationHeader from "../components/LocationHeader";
import { LOCATIONS } from "../data/locations";
import type { Kitchen } from "../data/mockKitchens";
import { useCartStore } from "../store/cartStore";
import { useLocationStore } from "../store/locationStore";
import { theme } from "../theme/theme";
import { getCartKitchenId } from "../utils/cart";
import { getRandomizedKitchens } from "../utils/getRandomizedKitchens";

export default function KitchenScreen({ navigation }: any) {
  const selectedCity = useLocationStore((state) => state.selectedCity);
  const setSelectedCity = useLocationStore((state) => state.setSelectedCity);
  const cartItems = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const [pendingKitchen, setPendingKitchen] = useState<Kitchen | null>(null);
  const kitchens = useMemo(
    () => getRandomizedKitchens(selectedCity),
    [selectedCity],
  );
  const handleSelectKitchen = (kitchen: Kitchen) => {
    const cartKitchenId = getCartKitchenId(cartItems);

    if (cartKitchenId && cartKitchenId !== kitchen.id) {
      setPendingKitchen(kitchen);
      return;
    }

    navigation.navigate("KitchenMenu", { kitchenId: kitchen.id });
  };
  const handleConfirmKitchenSwitch = () => {
    if (!pendingKitchen) return;

    clearCart();
    navigation.navigate("KitchenMenu", { kitchenId: pendingKitchen.id });
    setPendingKitchen(null);
  };

  return (
    <View style={styles.container}>
      <LocationHeader
        selectedCity={selectedCity}
        locations={LOCATIONS}
        onSelectLocation={setSelectedCity}
      />

      <View style={styles.hero}>
        <Text style={styles.title}>Cloud kitchens near you</Text>
        <Text style={styles.subtitle}>
          {selectedCity ? `Kitchens in ${selectedCity}` : "Select a city first"}
        </Text>
      </View>

      <KitchenList
        kitchens={kitchens}
        emptyMessage="Select a location on Home to see kitchens."
        onSelectKitchen={handleSelectKitchen}
      />

      <CartSwitchModal
        visible={pendingKitchen !== null}
        nextKitchen={pendingKitchen}
        onCancel={() => setPendingKitchen(null)}
        onConfirm={handleConfirmKitchenSwitch}
      />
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
    paddingVertical: 22,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: theme.colors.text,
  },
  subtitle: {
    fontSize: 16,
    marginTop: 10,
    color: theme.colors.muted,
  },
});
