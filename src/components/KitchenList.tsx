import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  FlatList,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import type { Kitchen } from "../data/mockKitchens";
import { theme } from "../theme/theme";

type KitchenListProps = {
  kitchens: Kitchen[];
  emptyMessage?: string;
  onSelectKitchen?: (kitchen: Kitchen) => void;
};

export default function KitchenList({
  kitchens,
  emptyMessage = "No kitchens available right now.",
  onSelectKitchen,
}: KitchenListProps) {
  return (
    <FlatList
      data={kitchens}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.listContent}
      renderItem={({ item, index }) => (
        <KitchenCard
          kitchen={item}
          index={index}
          onPress={() => onSelectKitchen?.(item)}
        />
      )}
      ListEmptyComponent={<Text style={styles.emptyText}>{emptyMessage}</Text>}
    />
  );
}

function KitchenCard({
  kitchen,
  index,
  onPress,
}: {
  kitchen: Kitchen;
  index: number;
  onPress: () => void;
}) {
  const entrance = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(entrance, {
      toValue: 1,
      duration: 260,
      delay: index * 70,
      useNativeDriver: true,
    }).start();
  }, [entrance, index]);

  return (
    <Animated.View
      style={[
        styles.animatedCard,
        {
          opacity: entrance,
          transform: [
            {
              translateY: entrance.interpolate({
                inputRange: [0, 1],
                outputRange: [18, 0],
              }),
            },
          ],
        },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.82}
        style={styles.kitchenCard}
        onPress={onPress}
      >
        <ImageBackground
          source={{ uri: kitchen.imageUrl }}
          style={styles.imageStrip}
          imageStyle={styles.kitchenImage}
        >
          <View style={styles.imageOverlay} />
          <Text style={styles.offerText}>Flat 20% off</Text>
        </ImageBackground>
        <View style={styles.cardBody}>
          <View style={styles.cardHeader}>
            <Text style={styles.kitchenName}>{kitchen.name}</Text>
            <View style={styles.ratingPill}>
              <Ionicons name="star" size={12} color="#fff" />
              <Text style={styles.ratingText}>{kitchen.rating.toFixed(1)}</Text>
            </View>
          </View>
          <Text style={styles.cuisine}>{kitchen.cuisine}</Text>
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={15} color={theme.colors.muted} />
              <Text style={styles.metaText}>{kitchen.deliveryTime}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="receipt-outline" size={15} color={theme.colors.muted} />
              <Text style={styles.metaText}>Min {kitchen.minimumOrder}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: 28,
  },
  animatedCard: {
    marginBottom: 14,
  },
  kitchenCard: {
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: "hidden",
    backgroundColor: theme.colors.surface,
    shadowColor: theme.colors.shadow,
    shadowOpacity: 0.16,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  imageStrip: {
    minHeight: 84,
    justifyContent: "flex-end",
    padding: 14,
    backgroundColor: theme.colors.primary,
  },
  kitchenImage: {
    resizeMode: "cover",
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.24)",
  },
  offerText: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: theme.radius.sm,
    overflow: "hidden",
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    color: theme.colors.primaryDark,
    fontSize: 12,
    fontWeight: "bold",
  },
  cardBody: {
    padding: 16,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  kitchenName: {
    flex: 1,
    fontSize: 18,
    fontWeight: "bold",
    color: theme.colors.text,
  },
  ratingPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.accent,
  },
  ratingText: {
    color: theme.colors.surface,
    fontWeight: "bold",
    fontSize: 12,
  },
  cuisine: {
    marginTop: 8,
    fontSize: 14,
    color: theme.colors.muted,
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
    marginTop: 14,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  metaText: {
    fontSize: 13,
    color: theme.colors.muted,
    fontWeight: "600",
  },
  emptyText: {
    fontSize: 15,
    color: theme.colors.muted,
  },
});
