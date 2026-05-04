import { useNavigation, useRoute } from "@react-navigation/native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function OrderSuccessScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const { totalAmount, address } = route.params || {};

  // 👉 Simple fake values (for now)
  const orderId = "ORD" + Math.floor(Math.random() * 100000);
  const deliveryTime = "30 mins";

  return (
    <View style={styles.container}>
      {/* ✅ Success Icon */}
      <Text style={styles.icon}>✅</Text>

      {/* 🎉 Title */}
      <Text style={styles.title}>Order Placed Successfully!</Text>

      {/* 📦 Info */}
      <Text style={styles.subtitle}>Your food is being prepared 🍽️</Text>

      {/* 🧾 Order Details */}
      <View style={styles.card}>
        <Text style={styles.label}>Order ID</Text>
        <Text style={styles.value}>{orderId}</Text>

        <Text style={styles.label}>Total Amount</Text>
        <Text style={styles.value}>₹{totalAmount}</Text>

        <Text style={styles.label}>Delivery Time</Text>
        <Text style={styles.value}>{deliveryTime}</Text>

        <Text style={styles.label}>Address</Text>
        <Text style={styles.value}>{address}</Text>
      </View>

      {/* 🚀 Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={styles.buttonText}>Go to Home</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => navigation.navigate("Orders")}
      >
        <Text style={styles.secondaryText}>View Orders</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    fontSize: 60,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    width: "100%",
    backgroundColor: "#f5f5f5",
    padding: 16,
    borderRadius: 10,
    marginBottom: 20,
  },
  label: {
    fontSize: 12,
    color: "#888",
    marginTop: 8,
  },
  value: {
    fontSize: 15,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#ff6347",
    padding: 16,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  secondaryButton: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ff6347",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  secondaryText: {
    color: "#ff6347",
    fontSize: 16,
    fontWeight: "bold",
  },
});
