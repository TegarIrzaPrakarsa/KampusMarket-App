// components/ProductCard.tsx
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

// Menambahkan interface untuk keamanan tipe data
interface Product {
  id: number;
  title: string;
  thumbnail: string;
  price: number;
  category: string;
}

// Menggunakan interface pada props
export default function ProductCard({ item }: { item: Product }) {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.card}
      // Memastikan navigasi sesuai dengan struktur folder product/[id].tsx
      onPress={() => router.push(`/product/${item.id}`)}
    >
      <Image
        source={{ uri: item.thumbnail }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.price}>${item.price}</Text>
        <Text style={styles.category}>{item.category}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 15,
    // Menambahkan shadow untuk iOS agar tampilan lebih rapi
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Tetap gunakan elevation untuk Android
    elevation: 3,
    overflow: "hidden",
  },
  image: { width: "100%", height: 150 },
  info: { padding: 10 },
  title: { fontSize: 16, fontWeight: "bold" },
  price: { color: "#007AFF", fontSize: 14, marginVertical: 4 },
  category: { fontSize: 12, color: "#888", textTransform: "capitalize" },
});
