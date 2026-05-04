import React, { useState } from "react";
import {
  FlatList,
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  View,
} from "react-native";

import type { Promotion } from "../data/mockPromotions";
import { theme } from "../theme/theme";

type PromotionCarouselProps = {
  promotions: Promotion[];
};

const CARD_WIDTH = 300;
const CARD_GAP = 14;

export default function PromotionCarousel({
  promotions,
}: PromotionCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    setActiveIndex(Math.round(offsetX / (CARD_WIDTH + CARD_GAP)));
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Offers for you</Text>
        <Text style={styles.sectionHint}>Fresh deals daily</Text>
      </View>

      <FlatList
        horizontal
        data={promotions}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH + CARD_GAP}
        decelerationRate="fast"
        contentContainerStyle={styles.listContent}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <ImageBackground
            source={{ uri: item.imageUrl }}
            style={styles.promoCard}
            imageStyle={styles.promoImage}
          >
            <View style={styles.overlay} />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{item.badge}</Text>
            </View>
            <View style={styles.copyWrap}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
            </View>
          </ImageBackground>
        )}
      />

      <View style={styles.dots}>
        {promotions.map((promotion, index) => (
          <View
            key={promotion.id}
            style={[styles.dot, activeIndex === index && styles.activeDot]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: theme.colors.text,
  },
  sectionHint: {
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    color: theme.colors.primary,
  },
  listContent: {
    gap: CARD_GAP,
    paddingRight: theme.spacing.page,
  },
  promoCard: {
    width: CARD_WIDTH,
    height: 150,
    justifyContent: "space-between",
    padding: 16,
    overflow: "hidden",
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.primary,
  },
  promoImage: {
    borderRadius: theme.radius.lg,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.38)",
  },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: theme.radius.sm,
    backgroundColor: "rgba(255, 255, 255, 0.92)",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "bold",
    color: theme.colors.primaryDark,
  },
  copyWrap: {
    maxWidth: 230,
  },
  title: {
    fontSize: 24,
    fontWeight: "900",
    color: theme.colors.surface,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "700",
    color: theme.colors.surface,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    marginTop: 10,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: theme.colors.border,
  },
  activeDot: {
    width: 18,
    backgroundColor: theme.colors.primary,
  },
});
