import { View, Text, StyleSheet, Button, Image } from "react-native";
import { useRouter } from "expo-router";

export default function ProfileScreen() {
  const router = useRouter();

  const handleLogout = () => {
    // Kembali ke halaman login
    router.replace("/");
  };

  return (
    <View style={styles.container}>
      {/* Menggunakan jalur yang benar: keluar 2 folder ke assets, lalu masuk ke images */}
      <Image
        source={require("../../assets/images/WhatsApp Image 2026-07-09 at 01.35.44.jpeg")}
        style={styles.profileImage}
      />

      <Text style={styles.title}>Profil Pengguna</Text>
      <Text style={styles.subtitle}>Selamat datang di KampusMarket</Text>

      <View style={styles.buttonContainer}>
        <Button title="Logout" color="#FF3B30" onPress={handleLogout} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75, // Membuat foto menjadi lingkaran sempurna
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "#007AFF",
  },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontSize: 16, color: "#666", marginBottom: 30 },
  buttonContainer: { width: "100%", maxWidth: 200 },
});
