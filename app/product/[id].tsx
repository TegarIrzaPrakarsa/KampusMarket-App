import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Button, // Import Button
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useWishlist } from "../../context/WishlistContext"; // Import hook wishlist

interface ProductDetail {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  brand: string;
  rating: number;
}

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const { addToWishlist } = useWishlist(); // Ambil fungsi addToWishlist
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <ActivityIndicator size="large" style={styles.center} />;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product?.thumbnail }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title}>{product?.title}</Text>
        <Text style={styles.brand}>{product?.brand}</Text>
        <Text style={styles.price}>${product?.price}</Text>
        <Text style={styles.rating}>⭐ {product?.rating}</Text>
        <Text style={styles.description}>{product?.description}</Text>

        {/* Tombol Favorit */}
        <View style={styles.buttonContainer}>
          <Button
            title="Tambah ke Favorit"
            onPress={() => product && addToWishlist(product)}
            color="#007AFF"
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center" },
  image: { width: "100%", height: 300 },
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: "bold" },
  brand: { fontSize: 16, color: "#666", marginBottom: 10 },
  price: {
    fontSize: 20,
    color: "#007AFF",
    fontWeight: "bold",
    marginVertical: 10,
  },
  rating: { fontSize: 16, marginBottom: 10 },
  description: { fontSize: 16, lineHeight: 24, color: "#333" },
  buttonContainer: { marginTop: 20 }, // Memberi jarak tombol
});
