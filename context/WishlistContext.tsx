import React, { createContext, useState, useContext } from "react";

const WishlistContext = createContext<any>(null);

export const WishlistProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [wishlist, setWishlist] = useState<any[]>([]);

  const addToWishlist = (product: any) => {
    setWishlist((prev) => [...prev, product]);
    alert("Produk ditambahkan ke wishlist!");
  };

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
