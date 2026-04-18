import { useState } from "react";
import AuthModal from "./AuthModal";
import CartDrawer from "./CartDrawer";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { 
  ShoppingCart, 
  LogOut, 
  User, 
  Home, 
  ShoppingBag, 
  Info, 
  PhoneCall 
} from "lucide-react";

export default function Navbar() {
  const [authOpen, setAuthOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);

  const { cart } = useCart();
  const { user, logout } = useAuth();

  const navLinks = [
    { name: "Home",  path: "/" },
    { name: "Products", path: "/products" },
    { name: "About",  path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      {/* Premium Frosted Glass Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 bg-black text-white flex items-center justify-center rounded-lg font-bold text-xl">
              S
            </div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">
              Shopzone
            </h1>
          </div>

          {/* Center Navigation Links (Hidden on very small screens) */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.path}
                className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-black transition-colors"
              >
                {link.icon}
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Action Menu */}
          <div className="flex items-center gap-5">
            
            {/* CART BUTTON WITH BADGE */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 text-gray-500 hover:text-black transition-colors rounded-full hover:bg-gray-100"
            >
              <ShoppingCart size={22} />
              {cart?.length > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 flex items-center justify-center bg-black text-white text-[10px] font-bold rounded-full border-2 border-white">
                  {cart.length}
                </span>
              )}
            </button>

            {/* DIVIDER */}
            <div className="w-px h-6 bg-gray-200"></div>

            {/* USER AUTH */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdown(!dropdown)}
                  className="flex items-center gap-2 p-1 pr-3 rounded-full border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all bg-white"
                >
                  <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-black font-semibold text-sm">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-gray-700 hidden sm:block">
                    {user.name}
                  </span>
                </button>

                {/* DROPDOWN MENU */}
                {dropdown && (
                  <div className="absolute right-0 mt-3 bg-white border border-gray-100 rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] p-2 w-48 animate-fadeIn">
                    <div className="px-3 py-2 border-b border-gray-50 mb-1">
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Account</p>
                    </div>
                    <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-600 hover:text-black hover:bg-gray-50 rounded-lg transition-colors">
                      <User size={16} /> Profile
                    </button>
                    <button
                      onClick={() => {
                        logout();
                        setDropdown(false);
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors mt-1"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setAuthOpen(true)}
                className="px-5 py-2.5 rounded-full bg-black text-white text-sm font-medium shadow-md hover:bg-gray-800 hover:shadow-lg transition-all active:scale-95"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </nav>

      {authOpen && <AuthModal close={() => setAuthOpen(false)} />}
      {cartOpen && <CartDrawer close={() => setCartOpen(false)} />}
    </>
  );
}