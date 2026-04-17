import { useState } from "react";
import AuthModal from "./AuthModal";
import CartDrawer from "./CartDrawer";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [authOpen, setAuthOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);

  const { cart } = useCart();
  const { user, logout } = useAuth();

  return (
    <>
      <div className="sticky top-0 z-50 backdrop-blur-md bg-white/10 border-b border-white/20 shadow-lg">
        <div className="flex justify-between items-center px-6 py-3">

          {/* Logo */}
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 bg-clip-text text-transparent">
            Shopzone
          </h1>

          <div className="flex items-center gap-4">

            {/* USER */}
            {user ? (
              <div className="relative">
                <div
                  onClick={() => setDropdown(!dropdown)}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold cursor-pointer"
                >
                  {user.name?.charAt(0).toUpperCase()}
                </div>

                {/* DROPDOWN */}
                {dropdown && (
                  <div className="absolute right-0 mt-2 bg-white text-black rounded shadow p-2 w-32">
                    <button
                      onClick={logout}
                      className="w-full text-left px-2 py-1 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setAuthOpen(true)}
                className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md hover:scale-105 transition"
              >
                Login
              </button>
            )}

            {/* CART */}
            <button
              onClick={() => setCartOpen(true)}
              className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-md hover:scale-105 transition"
            >
              Cart ({cart.length})
            </button>
          </div>
        </div>
      </div>

      {authOpen && <AuthModal close={() => setAuthOpen(false)} />}
      {cartOpen && <CartDrawer close={() => setCartOpen(false)} />}
    </>
  );
}