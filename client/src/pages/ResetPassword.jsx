import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [status, setStatus] = useState({
    type: null,
    message: "",
  });

  const submit = async () => {
    try {
      setStatus({ type: null, message: "" });

      if (!password || !confirmPassword) {
        return setStatus({
          type: "error",
          message: "Please fill all fields",
        });
      }

      if (password !== confirmPassword) {
        return setStatus({
          type: "error",
          message: "Passwords do not match",
        });
      }

      const res = await API.post(
        `/auth/reset-password/${token}`,
        { password }
      );

      setStatus({
        type: "success",
        message: res.data.message || "Password reset successful 🎉",
      });

      // redirect to login
      setTimeout(() => {
        navigate("/");
      }, 2000);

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
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        
        <h2 className="text-2xl font-semibold text-center mb-6">
          Reset Password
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
          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="input"
          />
        </div>

        {/* Button */}
        <button
          onClick={submit}
          className="w-full mt-6 bg-black text-white py-3 rounded-xl hover:bg-gray-800"
        >
          Reset Password
        </button>
      </div>
    </div>
  );
}