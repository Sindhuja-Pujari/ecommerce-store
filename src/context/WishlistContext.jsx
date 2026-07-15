import { createContext, useContext, useEffect, useState } from "react";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlists, setWishlists] = useState(() => {
    const stored = localStorage.getItem("wishlists");

    return stored
      ? JSON.parse(stored)
      : [
        {
          id: crypto.randomUUID(),
          name: "My Wishlist",
          items: [],
        },
      ];
  });

  useEffect(() => {
    localStorage.setItem("wishlists", JSON.stringify(wishlists));
  }, [wishlists]);

  function createWishlist(name) {
    if (!name.trim()) return;

    const exists = wishlists.some(
      (w) => w.name.toLowerCase() === name.toLowerCase()
    );

    if (exists) {
      console.warn("Wishlist already exists");
      return;
    }

    setWishlists((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name: name.trim(),
        items: [],
      },
    ]);
  }

  function deleteWishlist(id) {
    setWishlists(wishlists.filter((w) => w.id !== id));
  }

  function addToWishlist(product, wishlistId) {
    setWishlists((prev) =>
      prev.map((list) => {
        if (list.id !== wishlistId) return list;

        const alreadyExists = list.items.some(
          (item) => item.id === product.id
        );

        if (alreadyExists) return list;

        return {
          ...list,
          items: [...list.items, product],
        };
      })
    );
  }

  function removeFromWishlist(productId, wishlistId) {
    setWishlists((prev) =>
      prev.map((list) =>
        list.id === wishlistId
          ? {
            ...list,
            items: list.items.filter((p) => p.id !== productId),
          }
          : list
      )
    );
  }

  function mergeWishlists(sourceId, destinationId) {
    if (sourceId === destinationId) {
      console.warn("Select different wishlists");
      return;
    }

    const source = wishlists.find((w) => w.id === sourceId);
    const destination = wishlists.find((w) => w.id === destinationId);

    if (!source || !destination) return;

    const merged = [...destination.items];

    source.items.forEach((item) => {
      if (!merged.some((p) => p.id === item.id)) {
        merged.push(item);
      }
    });

    setWishlists(
      wishlists
        .filter((w) => w.id !== sourceId)
        .map((w) =>
          w.id === destinationId
            ? {
              ...w,
              items: merged,
            }
            : w
        )
    );
  }

  return (
    <WishlistContext.Provider
      value={{
        wishlists,
        createWishlist,
        deleteWishlist,
        addToWishlist,
        removeFromWishlist,
        mergeWishlists,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}