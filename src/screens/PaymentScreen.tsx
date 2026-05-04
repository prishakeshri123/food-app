import { useNavigation, useRoute } from "@react-navigation/native";
import { useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { startRazorpayPayment } from "../services/paymentService";
import { useCartStore } from "../store/cartStore";

const PAYMENT_OPTIONS = [
  { id: "razorpay", label: "UPI / Card / NetBanking" },
  { id: "cod", label: "Cash on Delivery" },
];

export default function PaymentScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const clearCart = useCartStore((state) => state.clearCart);

  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Data from Checkout
  const { totalAmount, address, phoneNumber } = route.params || {};

  const handlePayment = async () => {
    if (!selected) {
      Alert.alert("Please select payment method");
      return;
    }

    if (!totalAmount) {
      Alert.alert("Invalid order amount");
      return;
    }

    // 🟢 COD FLOW
    if (selected === "cod") {
      clearCart(); // clear after order success
      Alert.alert("Order placed successfully (Cash on Delivery)");

      navigation.replace("SuccessPage", { totalAmount, address });
      return;
    }

    // 🔵 ONLINE PAYMENT FLOW
    try {
      setLoading(true);

      const res = await startRazorpayPayment(totalAmount);

      if (res.success) {
        clearCart(); // clear only after success
        Alert.alert("Payment Successful 🎉");

        navigation.replace("SuccessPage", { totalAmount, address });
      } else {
        Alert.alert("Payment Failed", "Please try again");
      }
    } catch (error) {
      Alert.alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Payment Method</Text>

      {/* 💰 Order Summary */}
      <View style={styles.summaryBox}>
        <Text style={styles.summaryText}>Total Amount</Text>
        <Text style={styles.amount}>₹{totalAmount}</Text>
      </View>

      {/* 💳 Payment Options */}
      {PAYMENT_OPTIONS.map((option) => {
        const isSelected = selected === option.id;

        return (
          <TouchableOpacity
            key={option.id}
            style={[styles.card, isSelected && styles.selectedCard]}
            onPress={() => setSelected(option.id)}
          >
            <Text style={[styles.text, isSelected && styles.selectedText]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        );
      })}

      {/* 🚀 Pay Button */}
      <TouchableOpacity
        style={[styles.button, (!selected || loading) && { opacity: 0.5 }]}
        disabled={!selected || loading}
        onPress={handlePayment}
      >
        <Text style={styles.buttonText}>
          {loading ? "Processing..." : "Pay Now"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  summaryBox: {
    padding: 16,
    borderRadius: 10,
    backgroundColor: "#f5f5f5",
    marginBottom: 20,
  },
  summaryText: {
    fontSize: 14,
    color: "#666",
  },
  amount: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 4,
  },
  card: {
    padding: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    marginBottom: 12,
  },
  selectedCard: {
    borderColor: "#ff6347",
    backgroundColor: "#fff0ec",
  },
  text: {
    fontSize: 16,
  },
  selectedText: {
    fontWeight: "bold",
    color: "#ff6347",
  },
  button: {
    marginTop: 20,
    backgroundColor: "#ff6347",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
