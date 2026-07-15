import { useEffect, useState } from "react";
import { fetchProducts } from "../services/api";
import ProductCard from "../components/ProductCard";

function Home() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadProducts() {
            const data = await fetchProducts();
            setProducts(data);
            setLoading(false);
        }

        loadProducts();
    }, []);

    if (loading) {
        return <h2>Loading products...</h2>;
    }

    return (
        <div style={{ padding: "20px" }}>
            <h1>E-Commerce Store</h1>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))",
                    gap: "20px",
                    marginTop: "20px",
                }}
            >
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}

export default Home;