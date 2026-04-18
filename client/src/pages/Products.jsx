import { useEffect, useState } from "react";
import API from "../services/api";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/products").then((res) => setProducts(res.data));
  }, []);

  const addToCart = async (id) => {
    await API.post("/cart/add", { productId: id });
    alert("Added to cart");
  };

  return (
    <div className="p-6 grid grid-cols-3 gap-6">
      {products.map((p) => (
        <div key={p._id} className="border p-4 rounded-xl">
          
          {/* Image */}
          <img
            src={p.image || "https://via.placeholder.com/200"}
            className="h-40 w-full object-cover"
            alt={p.name}
          />

          <h3 className="font-bold mt-2">{p.name}</h3>
          <p>₹{p.price}</p>

          <button
            onClick={() => addToCart(p._id)}
            className="bg-black text-white px-4 py-2 mt-2 rounded"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}