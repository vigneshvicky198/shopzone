import { useState, useEffect, useRef } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import {
  X,
  Eye,
  EyeOff,
} from "lucide-react";

export default function AuthModal({ close }) {
  const [mode, setMode] = useState("login"); // login | register | forgot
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

  // close outside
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

  // 🔥 SUBMIT
  const submit = async () => {
    try {
      setStatus({ type: null, message: "" });

      if (!form.email) {
        return setStatus({
          type: "error",
          message: "Please enter email",
        });
      }

      // FORGOT PASSWORD
      if (mode === "forgot") {
        const res = await API.post("/auth/forgot-password", {
          email: form.email.trim(),
        });

        return setStatus({
          type: "success",
          message: res.data.message || "Reset link sent 📧",
        });
      }

      if (!form.password) {
        return setStatus({
          type: "error",
          message: "Please enter password",
        });
      }

      const isLogin = mode === "login";

      const res = await API.post(
        isLogin ? "/auth/login" : "/auth/register",
        isLogin
          ? {
              email: form.email.trim(),
              password: form.password.trim(),
            }
          : {
              name: form.name,
              email: form.email.trim(),
              password: form.password.trim(),
            }
      );

      // LOGIN
      if (isLogin) {
        setStatus({
          type: "success",
          message: "Login successful! 👋",
        });

        setTimeout(() => {
          login(res.data.accessToken, res.data.user);
          close();
        }, 1200);
      }

      // REGISTER
      else {
        setStatus({
          type: "success",
          message: "Registered! Please verify email 📧",
        });

        setTimeout(() => {
          setMode("login");
          setForm({ name: "", email: "", password: "" });
          setStatus({ type: null, message: "" });
        }, 1500);
      }

    } catch (err) {
      setStatus({
        type: "error",
        message:
          err.response?.data?.message ||
          "Something went wrong",
      });
    }
  };

  const isSuccess = status.type === "success";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-sm">
      <div
        ref={modalRef}
        className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl relative"
      >
        {/* Close */}
        <button
          onClick={close}
          className="absolute top-5 right-5 text-gray-400 hover:text-black"
        >
          <X size={20} />
        </button>

        {/* Title */}
        <h2 className="text-2xl font-semibold text-center mb-6">
          {mode === "login"
            ? "Login"
            : mode === "register"
            ? "Register"
            : "Forgot Password"}
        </h2>

        {/* Status */}
        {status.message && (
          <div
            className={`p-3 mb-4 rounded-lg text-sm ${
              isSuccess
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {status.message}
          </div>
        )}

        {/* Inputs */}
        <div className="flex flex-col gap-4">
          {/* Name */}
          {mode === "register" && (
            <input
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="input"
            />
          )}

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            className="input"
          />

          {/* Password */}
          {mode !== "forgot" && (
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                placeholder="Password"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                className="input pr-10"
              />

              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-3 text-gray-400"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          )}

          {/* Forgot Password */}
          {mode === "login" && (
            <div className="text-right -mt-2">
              <button
                type="button"
                onClick={() => {
                  setMode("forgot");
                  setStatus({ type: null, message: "" });
                }}
                className="text-sm text-gray-500 hover:text-black transition"
              >
                Forgot password?
              </button>
            </div>
          )}
        </div>

        {/* Button */}
        <button
          onClick={submit}
          className="w-full mt-6 bg-black text-white py-3 rounded-xl hover:bg-gray-800"
        >
          {mode === "login"
            ? "Login"
            : mode === "register"
            ? "Register"
            : "Send Reset Link"}
        </button>

        {/* Switch */}
        {mode !== "forgot" ? (
          <p className="text-center mt-4 text-sm text-gray-500">
            {mode === "login" ? (
              <>
                Don't have an account?{" "}
                <button
                  onClick={() => setMode("register")}
                  className="text-black font-medium"
                >
                  Register
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  onClick={() => setMode("login")}
                  className="text-black font-medium"
                >
                  Login
                </button>
              </>
            )}
          </p>
        ) : (
          <p className="text-center mt-4 text-sm text-gray-500">
            <button
              onClick={() => setMode("login")}
              className="text-black font-medium"
            >
              Back to login
            </button>
          </p>
        )}
      </div>
    </div>
  );
}