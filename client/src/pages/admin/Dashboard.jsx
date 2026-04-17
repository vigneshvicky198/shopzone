import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="p-4">
      <h1 className="text-xl mb-4">Admin Dashboard</h1>

      <Link to="/admin/add-product">
        <button className="bg-black text-white p-2">
          Add Product
        </button>
      </Link>
    </div>
  );
}