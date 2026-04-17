import axios from "axios";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { cart } = useCart();

  const pay = async () => {
    const total = cart.reduce((a, c) => a + c.price, 0);

    const { data } = await axios.post("/api/payment/create-order", {
      amount: total,
    });

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: data.amount,
      order_id: data.id,

      handler: async (res) => {
        await axios.post("/api/payment/verify", res);
        alert("Payment Success");
      },
    };

    new window.Razorpay(options).open();
  };

  return <button onClick={pay}>Pay Now</button>;
}