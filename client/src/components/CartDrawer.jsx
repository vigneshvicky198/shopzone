import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function CartDrawer({ close }) {
  const { cart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((a, c) => a + c.price, 0);

  return (
    <div className="fixed right-0 top-0 w-80 h-full bg-white shadow-lg p-4">
      <h2 className="text-xl mb-4">Cart</h2>

      {cart.map((item, i) => (
        <div key={i} className="border-b py-2">
          <p>{item.name}</p>
          <p>₹{item.price}</p>
        </div>
      ))}

      <h3 className="mt-4">Total: ₹{total}</h3>

      <button
        className="bg-black text-white p-2 mt-4 w-full"
        onClick={() => {
          navigate("/checkout");
          close();
        }}
      >
        Checkout
      </button>

      <button onClick={close} className="mt-2 w-full">
        Close
      </button>
    </div>
  );
}