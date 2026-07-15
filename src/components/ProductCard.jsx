import { useEffect, useState } from "react";
import { useWishlist } from "../context/WishlistContext";

function ProductCard({ product }) {
  const { wishlists, addToWishlist } = useWishlist();

  const [selectedWishlist, setSelectedWishlist] = useState("");

  // Automatically select the first available wishlist
  useEffect(() => {
    if (
      wishlists.length > 0 &&
      !wishlists.some((list) => list.id === selectedWishlist)
    ) {
      setSelectedWishlist(wishlists[0].id);
    }
  }, [wishlists, selectedWishlist]);

  const handleAdd = () => {
    if (!selectedWishlist) {
      console.warn("Please create a wishlist first.");
      return;
    }

    addToWishlist(product, selectedWishlist);
    
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        background: "white",
        boxShadow: "0 2px 8px rgba(0,0,0,.1)",
      }}
    >
      <img
        src={product.image}
        alt={product.title}
        style={{
          width: "100%",
          height: "180px",
          objectFit: "contain",
        }}
      />

      <h3
        style={{
          fontSize: "16px",
          minHeight: "55px",
        }}
      >
        {product.title}
      </h3>

      <h2>${product.price}</h2>

      <select
        value={selectedWishlist}
        onChange={(e) => setSelectedWishlist(e.target.value)}
        style={{
          width: "100%",
          padding: "8px",
          marginBottom: "10px",
        }}
      >
        {wishlists.length === 0 ? (
          <option value="">No Wishlist Available</option>
        ) : (
          wishlists.map((list) => (
            <option key={list.id} value={list.id}>
              {list.name}
            </option>
          ))
        )}
      </select>

      <button
        onClick={handleAdd}
        disabled={wishlists.length === 0}
        style={{
          width: "100%",
          padding: "10px",
          background: wishlists.length === 0 ? "#999" : "#ff4081",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: wishlists.length === 0 ? "not-allowed" : "pointer",
        }}
      >
        ❤️ Add to Wishlist
      </button>
    </div>
  );
}

export default ProductCard;