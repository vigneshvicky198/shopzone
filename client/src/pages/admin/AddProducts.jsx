import { useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";

export default function AddProduct() {
  const [form, setForm] = useState({});
  const { token } = useAuth();

  const submit = async () => {
    await axios.post("/api/products", form, {
      headers: {
        Authorization: "Bearer " + token,
      },
    });

    alert("Product Added");
  };

  return (
    <div>
      <input
        placeholder="Name"
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        placeholder="Price"
        onChange={(e) =>
          setForm({ ...form, price: e.target.value })
        }
      />

      <button onClick={submit}>Add Product</button>
    </div>
  );
}