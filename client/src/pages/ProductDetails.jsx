import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const { addToCart } = useCart();

  useEffect(() => {
    axios.get(`/api/products/${id}`).then((res) => {
      setProduct(res.data);
    });
  }, [id]);

  return (
    <div className="p-6 max-w-lg mx-auto">

      {/* Image */}
      <img
        src={product.image || "https://via.placeholder.com/300"}
        className="h-60 w-full object-cover mb-4"
        alt={product.name}
      />

      <h1 className="text-xl font-bold">{product.name}</h1>
      <p className="text-lg">₹{product.price}</p>
      <p className="text-gray-600 mt-2">{product.description}</p>

      <button
        onClick={() => addToCart(product)}
        className="bg-black text-white px-4 py-2 mt-4 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}