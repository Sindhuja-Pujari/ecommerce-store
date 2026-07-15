import { useState } from "react";

function MergeModal({ wishlists, mergeWishlists }) {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");

  const handleMerge = () => {
    if (!source || !destination) {
      console.warn("Select both wishlists.");
      return;
    }

    if (source === destination) {
      console.warn("Source and destination cannot be the same.");
      return;
    }

    mergeWishlists(source, destination);

    setSource("");
    setDestination("");
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "20px",
        marginTop: "30px",
        borderRadius: "10px",
        background: "#fafafa",
      }}
    >
      <h2>Merge Wishlists</h2>

      <div style={{ display: "flex", gap: "15px", marginTop: "15px" }}>
        <select
          value={source}
          onChange={(e) => setSource(e.target.value)}
          style={{ flex: 1, padding: "10px" }}
        >
          <option value="">Source Wishlist</option>

          {wishlists.map((list) => (
            <option key={list.id} value={list.id}>
              {list.name}
            </option>
          ))}
        </select>

        <select
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          style={{ flex: 1, padding: "10px" }}
        >
          <option value="">Destination Wishlist</option>

          {wishlists.map((list) => (
            <option key={list.id} value={list.id}>
              {list.name}
            </option>
          ))}
        </select>

        <button
          onClick={handleMerge}
          style={{
            padding: "10px 20px",
            background: "#1976d2",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Merge
        </button>
      </div>
    </div>
  );
}

export default MergeModal;