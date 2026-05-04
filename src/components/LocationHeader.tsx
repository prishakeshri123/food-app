import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import type { LocationOption } from "../data/locations";
import { theme } from "../theme/theme";

type LocationHeaderProps = {
  selectedCity: string | null;
  locations: LocationOption[];
  onSelectLocation: (city: string) => void;
};

export default function LocationHeader({
  selectedCity,
  locations,
  onSelectLocation,
}: LocationHeaderProps) {
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const selectedLocation = locations.find(
    (location) => location.city === selectedCity,
  );

  const handleSelect = (city: string) => {
    onSelectLocation(city);
    setIsPickerOpen(false);
  };

  return (
    <>
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.header}
        onPress={() => setIsPickerOpen(true)}
      >
        <View style={styles.iconWrap}>
          <Ionicons name="location-sharp" size={20} color="#ff4f2f" />
        </View>
        <View style={styles.locationTextWrap}>
          <View style={styles.cityRow}>
            <Text style={styles.cityText}>
              {selectedLocation?.city ?? "Select location"}
            </Text>
            <Ionicons name="chevron-down" size={18} color="#222" />
          </View>
          <Text style={styles.areaText} numberOfLines={1}>
            {selectedLocation
              ? `Delivering to ${selectedLocation.area}`
              : "Choose where you want food delivered"}
          </Text>
        </View>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent
        visible={isPickerOpen}
        onRequestClose={() => setIsPickerOpen(false)}
      >
        <Pressable
          style={styles.backdrop}
          onPress={() => setIsPickerOpen(false)}
        />
        <View style={styles.sheet}>
          <View style={styles.sheetHandle} />
          <Text style={styles.sheetTitle}>Select delivery location</Text>

          {locations.map((location) => {
            const isSelected = location.city === selectedCity;

            return (
              <TouchableOpacity
                key={location.city}
                activeOpacity={0.8}
                style={[
                  styles.locationOption,
                  isSelected && styles.selectedOption,
                ]}
                onPress={() => handleSelect(location.city)}
              >
                <View style={styles.optionIcon}>
                  <Ionicons
                    name={isSelected ? "checkmark-circle" : "location-outline"}
                    size={22}
                    color={isSelected ? "#ff4f2f" : "#666"}
                  />
                </View>
                <View style={styles.optionTextWrap}>
                  <Text style={styles.optionCity}>{location.city}</Text>
                  <Text style={styles.optionArea}>{location.area}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    shadowColor: theme.colors.shadow,
    shadowOpacity: 0.14,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 7 },
    elevation: 2,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.primarySoft,
  },
  locationTextWrap: {
    flex: 1,
  },
  cityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  cityText: {
    fontSize: 18,
    fontWeight: "bold",
    color: theme.colors.text,
  },
  areaText: {
    marginTop: 2,
    fontSize: 13,
    color: theme.colors.muted,
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.35)",
  },
  sheet: {
    position: "absolute",
    right: 0,
    bottom: 0,
    left: 0,
    padding: 20,
    paddingBottom: 28,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    backgroundColor: theme.colors.surface,
  },
  sheetHandle: {
    alignSelf: "center",
    width: 60,
    height: 4,
    borderRadius: 2,
    marginBottom: 18,
    backgroundColor: theme.colors.border,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: theme.colors.text,
    marginBottom: 14,
  },
  locationOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: 10,
  },
  selectedOption: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primarySoft,
  },
  optionIcon: {
    width: 28,
    alignItems: "center",
  },
  optionTextWrap: {
    flex: 1,
  },
  optionCity: {
    fontSize: 16,
    fontWeight: "bold",
    color: theme.colors.text,
  },
  optionArea: {
    marginTop: 2,
    fontSize: 13,
    color: theme.colors.muted,
  },
});
