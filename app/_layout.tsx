// app/_layout.tsx
import { Stack } from "expo-router";
import { WishlistProvider } from "../context/WishlistContext"; // Import provider

export default function RootLayout() {
  return (
    // Membungkus seluruh aplikasi dengan Provider agar data wishlist bisa diakses dari mana saja
    <WishlistProvider>
      <Stack>
        {/* Halaman login tanpa header */}
        <Stack.Screen name="index" options={{ headerShown: false }} />

        {/* Folder (tabs) juga tanpa header karena nanti diatur di dalamnya */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

        {/* Halaman detail produk tetap pakai header */}
        <Stack.Screen
          name="product/[id]"
          options={{ title: "Detail Produk" }}
        />
      </Stack>
    </WishlistProvider>
  );
}
