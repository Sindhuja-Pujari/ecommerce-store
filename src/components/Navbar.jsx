import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px 30px",
        background: "#222",
        color: "white",
      }}
    >
      <h2>🛍️ Shop</h2>

      <div>
        <Link
          to="/"
          style={{
            color: "white",
            marginRight: "20px",
            textDecoration: "none",
          }}
        >
          Store
        </Link>

        <Link
          to="/wishlist"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Wishlists
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;