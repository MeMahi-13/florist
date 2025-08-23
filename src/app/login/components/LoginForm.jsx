"use client";

import { UserContext } from "@/context/UserContext";
import { signIn } from "next-auth/react";
import { useContext, useState } from "react";

export default function LoginForm() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { login } = useContext(UserContext);

  const handleChange = (e) =>
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      let data;
      const ct = res.headers.get("content-type");
      if (ct && ct.includes("application/json")) {
        data = await res.json();
      } else {
        const text = await res.text();
        throw new Error(text || "Non-JSON error response");
      }

      if (!res.ok) {
        alert(data.error || "Login failed");
        return;
      }

      login(data.user);
      alert(`Welcome, ${data.user.name || data.user.email}!`);

      window.location.href = "/";
    } catch (err) {
      console.error("LOGIN_CLIENT_ERROR:", err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    signIn(provider, { callbackUrl: "/" });
  };

  return (
    <div className="max-w-xl mx-auto bg-base-300 text-white shadow-lg rounded-xl p-10">
      <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>

      {/* Email/Password Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border p-3 pr-20 rounded text-lg"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full border p-3 pr-20 rounded text-lg"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-500 text-white py-3 rounded-lg text-lg hover:bg-green-600 disabled:bg-gray-400"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      {/* Social Login */}
      <div className="mt-8 flex flex-col gap-4">
        <button
          onClick={() => handleSocialLogin("google")}
          className="w-full bg-red-500 text-white py-3 rounded-lg text-lg hover:bg-red-600"
        >
          Login with Google
        </button>
      </div>
    </div>
  );
}
