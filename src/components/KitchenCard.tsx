import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function KitchenCard({ item, onPress }: any) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {/* 🍽️ Image */}
      <Image source={{ uri: item.image }} style={styles.image} />

      {/* 📦 Info */}
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>

        <Text style={styles.meta}>
          ⭐ {item.rating} • {item.time}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#fff",
    elevation: 2,
  },
  image: {
    width: "100%",
    height: 140,
  },
  info: {
    padding: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  meta: {
    marginTop: 4,
    color: "#666",
  },
});
