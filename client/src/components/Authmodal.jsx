import { useState, useEffect, useRef } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import {
  X,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export default function AuthModal({ close }) {
  const [mode, setMode] = useState("login");
  const [showPass, setShowPass] = useState(false);

  const [status, setStatus] = useState({
    type: null,
    message: "",
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { login } = useAuth();
  const modalRef = useRef();

  // outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (!modalRef.current?.contains(e.target)) close();
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [close]);

  // esc close
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [close]);

  const submit = async () => {
    try {
      setStatus({ type: null, message: "" });

      const isLogin = mode === "login";

      const res = await API.post(
        isLogin ? "/auth/login" : "/auth/register",
        isLogin
          ? { email: form.email, password: form.password }
          : form
      );

      // ✅ LOGIN FLOW
      if (isLogin) {
        setStatus({
          type: "success",
          message: "Login successful! Welcome back 👋",
        });

        setTimeout(() => {
          login(res.data.accessToken, res.data.user); // ✅ FIXED
          close();
        }, 1200);
      }

      // ✅ REGISTER FLOW
      else {
        setStatus({
          type: "success",
          message: "Registration successful! Please login 🔐",
        });

        // clear password + switch to login
        setTimeout(() => {
          setMode("login");
          setForm({ ...form, password: "" });
          setStatus({ type: null, message: "" });
        }, 1500);
      }

    } catch (err) {
      setStatus({
        type: "error",
        message:
          err.response?.data?.message ||
          "Something went wrong. Try again.",
      });
    }
  };

  const isSuccess = status.type === "success";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      
      <div
        ref={modalRef}
        className={`relative w-[420px] p-8 rounded-3xl backdrop-blur-xl border transition-all duration-500 animate-fadeIn ${
          isSuccess
            ? "bg-gradient-to-br from-emerald-900/60 to-black/60 border-emerald-500/50 shadow-[0_0_40px_rgba(16,185,129,0.4)]"
            : "bg-gradient-to-br from-purple-900/40 to-black/40 border-white/20 shadow-[0_0_40px_rgba(168,85,247,0.3)]"
        }`}
      >
        {/* Close */}
        <button
          onClick={close}
          disabled={isSuccess}
          className={`absolute top-4 right-4 transition ${
            isSuccess ? "text-transparent" : "text-white hover:text-red-400"
          }`}
        >
          <X size={22} />
        </button>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-white mb-6">
          {mode === "login" ? "Welcome Back" : "Create Account"}
        </h2>

        {/* Status Message */}
        {status.message && (
          <div
            className={`mb-4 flex items-center gap-2 p-3 rounded-lg border ${
              isSuccess
                ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
                : "bg-red-500/20 border-red-500/50 text-red-300"
            }`}
          >
            {isSuccess ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            <p className="text-sm">{status.message}</p>
          </div>
        )}

        {/* Inputs */}
        <div className="flex flex-col gap-4">

          {mode === "register" && (
            <div className="relative">
              <User className="icon" size={18} />
              <input
                className="input2"
                placeholder="Full Name"
                disabled={isSuccess}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />
            </div>
          )}

          <div className="relative">
            <Mail className="icon" size={18} />
            <input
              className="input2"
              placeholder="Email"
              disabled={isSuccess}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />
          </div>

          <div className="relative">
            <Lock className="icon" size={18} />
            <input
              type={showPass ? "text" : "password"}
              className="input2 pr-10"
              placeholder="Password"
              disabled={isSuccess}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />

            <button
              onClick={() => setShowPass(!showPass)}
              disabled={isSuccess}
              className="absolute right-3 top-3 text-gray-400 hover:text-white"
            >
              {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Button */}
        <button
          onClick={submit}
          disabled={isSuccess}
          className={`w-full mt-6 py-3 rounded-full text-white font-semibold transition ${
            isSuccess
              ? "bg-emerald-500 cursor-not-allowed"
              : "bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 hover:scale-105"
          }`}
        >
          {isSuccess ? "Success!" : mode === "login" ? "Login" : "Register"}
        </button>

        {/* Switch */}
        {!isSuccess && (
          <p
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setStatus({ type: null, message: "" });
            }}
            className="text-center text-gray-400 mt-5 cursor-pointer hover:text-white"
          >
            {mode === "login"
              ? "Don't have an account? Create one"
              : "Already have an account? Login"}
          </p>
        )}
      </div>
    </div>
  );
}