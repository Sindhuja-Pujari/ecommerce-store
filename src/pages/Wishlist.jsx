import { useState } from "react";
import { useWishlist } from "../context/WishlistContext";
import MergeModal from "../components/MergeModal";

function Wishlist() {
  const {
    wishlists,
    createWishlist,
    deleteWishlist,
    removeFromWishlist,
    mergeWishlists,
  } = useWishlist();

  const [wishlistName, setWishlistName] = useState("");

  const handleCreate = () => {
  if (!wishlistName.trim()) return;

  createWishlist(wishlistName);
  setWishlistName("");
};

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "1000px",
        margin: "0 auto",
      }}
    >
      <h1>My Wishlists</h1>

      <div
        style={{
          display: "flex",
          gap: "10px",
          margin: "20px 0",
        }}
      >
        <input
          type="text"
          placeholder="Enter wishlist name"
          value={wishlistName}
          onChange={(e) => setWishlistName(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
          }}
        />

        <button
          onClick={handleCreate}
          style={{
            padding: "10px 20px",
            cursor: "pointer",
          }}
        >
          Create
        </button>
      </div>

      {wishlists.length === 0 ? (
        <p>No wishlists created.</p>
      ) : (
        wishlists.map((wishlist) => (
          <div
            key={wishlist.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "20px",
              marginBottom: "20px",
              background: "#fff",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <h2>{wishlist.name}</h2>

              <button
                onClick={() => deleteWishlist(wishlist.id)}
                style={{
                  background: "#dc3545",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  cursor: "pointer",
                  borderRadius: "5px",
                }}
              >
                Delete Wishlist
              </button>
            </div>

            {wishlist.items.length === 0 ? (
              <p>No products in this wishlist.</p>
            ) : (
              wishlist.items.map((product) => (
                <div
                  key={product.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderBottom: "1px solid #eee",
                    padding: "10px 0",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "15px",
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      width="60"
                      height="60"
                      style={{ objectFit: "contain" }}
                    />

                    <div>
                      <h4>{product.title}</h4>
                      <p>${product.price}</p>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      removeFromWishlist(product.id, wishlist.id)
                    }
                    style={{
                      background: "#ff5252",
                      color: "white",
                      border: "none",
                      padding: "8px 12px",
                      cursor: "pointer",
                      borderRadius: "5px",
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))
            )}
          </div>
        ))
      )}

      {wishlists.length >= 2 && (
        <MergeModal
          wishlists={wishlists}
          mergeWishlists={mergeWishlists}
        />
      )}
    </div>
  );
}

export default Wishlist;