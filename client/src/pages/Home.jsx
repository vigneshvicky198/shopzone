import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("/api/products");

        console.log("API Response:", res.data); // 🔍 debug

        // ✅ Handle both formats:
        // 1. res.data = []
        // 2. res.data = { products: [] }

        if (Array.isArray(res.data)) {
          setProducts(res.data);
        } else if (Array.isArray(res.data.products)) {
          setProducts(res.data.products);
        } else {
          setProducts([]); // fallback
        }

      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
      {products.length > 0 ? (
        products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))
      ) : (
        <p>No products found</p>
      )}
    </div>
  );
}