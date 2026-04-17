import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((a, c) => a + c.price, 0);

  return (
    <div className="p-4">
      <h1 className="text-xl mb-4">Cart</h1>

      {cart.map((item, i) => (
        <div key={i} className="border-b py-2">
          <p>{item.name}</p>
          <p>₹{item.price}</p>
        </div>
      ))}

      <h2>Total: ₹{total}</h2>

      <button
        className="bg-black text-white p-2 mt-4"
        onClick={() => navigate("/checkout")}
      >
        Checkout
      </button>
    </div>
  );
}