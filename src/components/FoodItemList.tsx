import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import type { FoodItem } from "../data/mockFoodItems";
import { theme } from "../theme/theme";

type FoodItemListProps = {
  foodItems: FoodItem[];
  emptyMessage?: string;
  quantities?: Record<string, number>;
  onIncrement?: (foodItem: FoodItem) => void;
  onDecrement?: (foodItem: FoodItem) => void;
};

export default function FoodItemList({
  foodItems,
  emptyMessage = "No food items available.",
  quantities = {},
  onIncrement,
  onDecrement,
}: FoodItemListProps) {
  return (
    <FlatList
      data={foodItems}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.listContent}
      renderItem={({ item }) => (
        <View style={styles.foodCard}>
          <View style={styles.foodInfo}>
            <View style={styles.foodHeader}>
              <View
                style={[
                  styles.foodTypeDot,
                  item.isVeg ? styles.vegDot : styles.nonVegDot,
                ]}
              />
              <Text style={styles.foodName}>{item.name}</Text>
            </View>
            <Text style={styles.foodPrice}>{item.price}</Text>
            <Text style={styles.foodDescription}>{item.description}</Text>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={13} color={theme.colors.accent} />
              <Text style={styles.foodRating}>{item.rating.toFixed(1)} rated</Text>
            </View>
          </View>

          <View style={styles.foodMedia}>
            <Image source={{ uri: item.imageUrl }} style={styles.foodImage} />
            {quantities[item.id] ? (
              <View style={styles.quantityControl}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => onDecrement?.(item)}
                >
                  <Text style={styles.quantityButtonText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.quantityText}>{quantities[item.id]}</Text>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => onIncrement?.(item)}
                >
                  <Text style={styles.quantityButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => onIncrement?.(item)}
              >
                <Text style={styles.addButtonText}>Add</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}
      ListEmptyComponent={<Text style={styles.emptyText}>{emptyMessage}</Text>}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: 96,
  },
  foodCard: {
    flexDirection: "row",
    gap: 14,
    padding: 16,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: 14,
    backgroundColor: theme.colors.surface,
    shadowColor: theme.colors.shadow,
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 7 },
    elevation: 2,
  },
  foodInfo: {
    flex: 1,
  },
  foodHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  foodTypeDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  vegDot: {
    backgroundColor: theme.colors.accent,
  },
  nonVegDot: {
    backgroundColor: theme.colors.danger,
  },
  foodName: {
    flex: 1,
    fontSize: 17,
    fontWeight: "bold",
    color: theme.colors.text,
  },
  foodPrice: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: "bold",
    color: theme.colors.text,
  },
  foodDescription: {
    marginTop: 8,
    fontSize: 14,
    color: theme.colors.muted,
  },
  foodRating: {
    fontSize: 13,
    color: theme.colors.muted,
    fontWeight: "600",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 12,
  },
  foodMedia: {
    width: 112,
    alignItems: "center",
  },
  foodImage: {
    width: 112,
    height: 96,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surfaceWarm,
  },
  addButton: {
    marginTop: 10,
    minWidth: 86,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    alignItems: "center",
    backgroundColor: theme.colors.primarySoft,
  },
  addButtonText: {
    fontSize: 14,
    fontWeight: "bold",
    color: theme.colors.primary,
  },
  quantityControl: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
    overflow: "hidden",
  },
  quantityButton: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.primarySoft,
  },
  quantityButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: theme.colors.primary,
  },
  quantityText: {
    minWidth: 30,
    textAlign: "center",
    fontSize: 14,
    fontWeight: "bold",
    color: theme.colors.text,
  },
  emptyText: {
    fontSize: 15,
    color: theme.colors.muted,
  },
});
