import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../theme/theme";

type ScreenHeaderProps = {
  title?: string;
  subtitle?: string;
  meta?: string; // e.g. "North Indian • 25 mins"
};

export default function ScreenHeader({
  title,
  subtitle,
  meta,
}: ScreenHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      {meta ? <Text style={styles.meta}>{meta}</Text> : null}

      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 18,
    borderRadius: theme.radius.lg,
    marginBottom: 18,
    backgroundColor: theme.colors.surfaceWarm,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  meta: {
    marginTop: 6,
    fontSize: 13,
    color: theme.colors.muted,
  },

  subtitle: {
    marginTop: 10,
    fontSize: 12,
    fontWeight: "600",
    color: theme.colors.primary,
  },
});
