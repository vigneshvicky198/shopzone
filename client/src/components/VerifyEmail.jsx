import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const VerifyEmail = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [status, setStatus] = useState("loading"); 
  // loading | success | error
  const [message, setMessage] = useState("");

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const res = await axios.put(
          `${import.meta.env.VITE_API_URL}/auth/verify-email/${token}`
        );

        setStatus("success");
        setMessage(res.data.message);

        setTimeout(() => {
          navigate("/login");
        }, 3000);

      } catch (error) {
        setStatus("error");
        setMessage(
          error.response?.data?.message || "Verification failed"
        );
      }
    };

    if (token) verifyEmail();
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md text-center">
        
        {/* 🔄 Loading */}
        {status === "loading" && (
          <>
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <h2 className="text-xl font-semibold text-gray-700">
              Verifying your email...
            </h2>
          </>
        )}

        {/* ✅ Success */}
        {status === "success" && (
          <>
            <div className="text-green-500 text-5xl mb-4">✔</div>
            <h2 className="text-2xl font-bold text-green-600 mb-2">
              Email Verified
            </h2>
            <p className="text-gray-600 mb-4">{message}</p>
            <p className="text-sm text-gray-400">
              Redirecting to login...
            </p>
          </>
        )}

        {/* ❌ Error */}
        {status === "error" && (
          <>
            <div className="text-red-500 text-5xl mb-4">✖</div>
            <h2 className="text-2xl font-bold text-red-600 mb-2">
              Verification Failed
            </h2>
            <p className="text-gray-600 mb-4">{message}</p>

            <button
              onClick={() => navigate("/")}
              className="mt-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Go Home
            </button>
          </>
        )}

      </div>
    </div>
  );
};

export default VerifyEmail;