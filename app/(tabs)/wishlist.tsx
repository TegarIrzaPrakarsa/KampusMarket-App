import { View, Text, StyleSheet, FlatList } from "react-native";
import { useWishlist } from "../../context/WishlistContext"; // 1. Import hook wishlist

// Definisikan interface Product agar sesuai dengan data dari API
interface Product {
  id: number;
  title: string;
}

export default function WishlistScreen() {
  // 2. Ambil data wishlist dari Global State (Context)
  const { wishlist } = useWishlist();

  return (
    <View style={styles.container}>
      {/* 3. Gunakan data dari context (wishlist) untuk pengecekan */}
      {wishlist.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Wishlist Anda masih kosong.</Text>
          <Text style={styles.subText}>
            Tambahkan produk favorit Anda di sini!
          </Text>
        </View>
      ) : (
        <FlatList
          data={wishlist} // 4. Ganti wishlistItems dengan wishlist
          keyExtractor={(item: Product) => item.id.toString()}
          renderItem={({ item }: { item: Product }) => (
            <View style={styles.item}>
              <Text style={styles.itemText}>{item.title}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  subText: {
    fontSize: 14,
    color: "#666",
    marginTop: 5,
  },
  item: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 2, 
  },
  itemText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
