import React, { useState } from "react";
import { verifyOtp } from "../services/otp";

export default function OtpVerify({ email, onSuccess }) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await verifyOtp(email, code);
      setSuccess(true);
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || "Xác thực thất bại");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded shadow mt-8">
      <h2 className="text-xl font-bold mb-4 text-center">Xác thực tài khoản</h2>
      <p className="mb-4 text-center">Nhập mã OTP đã gửi về email <b>{email}</b></p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          className="w-full border px-4 py-2 rounded"
          placeholder="Nhập mã OTP"
          value={code}
          onChange={e => setCode(e.target.value)}
          maxLength={6}
          required
        />
        {error && <div className="text-red-600 text-sm">{error}</div>}
        {success && <div className="text-green-600 text-sm">Xác thực thành công! Bạn có thể đăng nhập.</div>}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700"
          disabled={loading}
        >
          {loading ? "Đang xác thực..." : "Xác thực"}
        </button>
      </form>
    </div>
  );
}
import React, { useState } from "react";
import { verifyOtp } from "../services/otp";

export default function OtpVerify({ email, onSuccess }) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await verifyOtp(email, code);
      setSuccess(true);
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || "Xác thực thất bại");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded shadow mt-8">
      <h2 className="text-xl font-bold mb-4 text-center">Xác thực tài khoản</h2>
      <p className="mb-4 text-center">Nhập mã OTP đã gửi về email <b>{email}</b></p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          className="w-full border px-4 py-2 rounded"
          placeholder="Nhập mã OTP"
          value={code}
          onChange={e => setCode(e.target.value)}
          maxLength={6}
          required
        />
        {error && <div className="text-red-600 text-sm">{error}</div>}
        {success && <div className="text-green-600 text-sm">Xác thực thành công! Bạn có thể đăng nhập.</div>}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700"
          disabled={loading}
        >
          {loading ? "Đang xác thực..." : "Xác thực"}
        </button>
      </form>
    </div>
  );
}
