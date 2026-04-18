// pages/Cart.jsx
import { useEffect, useState } from "react";
import API from "../services/api";

export default function Cart() {
  const [cart, setCart] = useState(null);

  useEffect(() => {
    API.get("/cart").then(res => setCart(res.data));
  }, []);

  const checkout = async () => {
    const res = await API.post("/checkout");
    alert(`Total Paid: ₹${res.data.total}`);
    setCart({ items: [] });
  };

  if (!cart) return <p>Loading...</p>;

  return (
    <div className="p-6">
      {cart.items?.map(item => (
        <div key={item._id} className="flex justify-between mb-2">
          <p>{item.product.name}</p>
          <p>{item.quantity}</p>
        </div>
      ))}

      <button
        onClick={checkout}
        className="bg-green-500 text-white px-4 py-2 mt-4"
      >
        Checkout
      </button>
    </div>
  );
}