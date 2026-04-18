import { useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";

export default function AddProduct() {
  const { token } = useAuth();

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Upload image via backend
  const uploadImage = async () => {
    const formData = new FormData();
    formData.append("image", image);

    const res = await axios.post(
      "http://localhost:5000/api/upload",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return res.data.imageUrl;
  };

  const submit = async () => {
    try {
      setLoading(true);

      let imageUrl = "";

      // upload image first
      if (image) {
        imageUrl = await uploadImage();
      }

      // send product data
      await axios.post(
        "/api/products",
        {
          ...form,
          image: imageUrl,
        },
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );

      alert("Product Added ✅");

      // reset form
      setForm({ name: "", price: "", description: "" });
      setImage(null);
      setPreview(null);

    } catch (err) {
      console.log(err);
      alert("Error adding product ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto space-y-4">
      <h2 className="text-xl font-bold">Add Product</h2>

      <input
        className="border p-2 w-full"
        placeholder="Product Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        className="border p-2 w-full"
        placeholder="Price"
        type="number"
        value={form.price}
        onChange={(e) =>
          setForm({ ...form, price: e.target.value })
        }
      />

      <textarea
        className="border p-2 w-full"
        placeholder="Description"
        value={form.description}
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />

      {/* File Input */}
      <input
        type="file"
        onChange={(e) => {
          const file = e.target.files[0];
          setImage(file);
          setPreview(URL.createObjectURL(file));
        }}
      />

      {/* Preview */}
      {preview && (
        <img
          src={preview}
          alt="preview"
          className="h-32 object-cover"
        />
      )}

      {/* Button */}
      <button
        onClick={submit}
        disabled={loading}
        className="bg-black text-white px-4 py-2 rounded"
      >
        {loading ? "Uploading..." : "Add Product"}
      </button>
    </div>
  );
}