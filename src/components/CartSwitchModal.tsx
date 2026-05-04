import React from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import type { Kitchen } from "../data/mockKitchens";
import { theme } from "../theme/theme";

type CartSwitchModalProps = {
  visible: boolean;
  nextKitchen: Kitchen | null;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function CartSwitchModal({
  visible,
  nextKitchen,
  onCancel,
  onConfirm,
}: CartSwitchModalProps) {
  return (
    <Modal animationType="fade" transparent visible={visible}>
      <Pressable style={styles.backdrop} onPress={onCancel} />
      <View style={styles.modalCard}>
        <Text style={styles.title}>Items already in cart</Text>
        <Text style={styles.message}>
          Your cart has items from another kitchen. Start a fresh cart for{" "}
          {nextKitchen?.name ?? "this kitchen"}?
        </Text>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.secondaryButton} onPress={onCancel}>
            <Text style={styles.secondaryButtonText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.primaryButton} onPress={onConfirm}>
            <Text style={styles.primaryButtonText}>Clear cart</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.42)",
  },
  modalCard: {
    position: "absolute",
    right: 20,
    bottom: 28,
    left: 20,
    padding: 20,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surface,
    shadowColor: theme.colors.shadow,
    shadowOpacity: 0.22,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: theme.colors.text,
  },
  message: {
    marginTop: 10,
    fontSize: 15,
    lineHeight: 22,
    color: theme.colors.muted,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
  },
  secondaryButton: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: "center",
    backgroundColor: theme.colors.surface,
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: "bold",
    color: theme.colors.text,
  },
  primaryButton: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: theme.radius.md,
    alignItems: "center",
    backgroundColor: theme.colors.primary,
  },
  primaryButtonText: {
    fontSize: 15,
    fontWeight: "bold",
    color: theme.colors.surface,
  },
});
