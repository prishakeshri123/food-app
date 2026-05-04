import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { theme } from "../theme/theme";

export default function BrandHeader() {
  return (
    <View style={styles.header}>
      <View style={styles.logoMark}>
        <View style={styles.logoInner}>
          <Ionicons name="restaurant" size={22} color={theme.colors.surface} />
        </View>
      </View>

      <View style={styles.brandTextWrap}>
        <Text style={styles.brandName}>Desi Haat</Text>
        <Text style={styles.brandTagline}>local kitchens, fresh cravings</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  logoMark: {
    width: 54,
    height: 54,
    borderRadius: 18,
    padding: 5,
    backgroundColor: theme.colors.primarySoft,
    shadowColor: theme.colors.shadow,
    shadowOpacity: 0.22,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 7 },
    elevation: 3,
  },
  logoInner: {
    flex: 1,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.primary,
  },
  brandTextWrap: {
    flex: 1,
  },
  brandName: {
    fontSize: 28,
    fontWeight: "900",
    color: theme.colors.text,
  },
  brandTagline: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0,
    textTransform: "uppercase",
    color: theme.colors.primaryDark,
  },
});
