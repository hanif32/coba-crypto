"use client";

import { useEffect, useState } from "react";
import axios from "axios";

// Buat instance Axios dengan baseURL dari ENV
const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000",
  withCredentials: true, // aktifkan kalau backend pakai cookie/session
});

export default function Home() {
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        // login demo
        const { data } = await API.post("/api/auth/login", {
          email: "demo@user.com",
          password: "demo123", 
        });
        setToken(data.token);
      } catch (err: any) {
        console.error("Login error:", err);
        setError(err.message);
      }
    })();
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-2xl font-bold mb-4">Next.js + Axios Demo</h1>

      {token ? (
        <p className="text-green-400">✅ Login success! Token: {token}</p>
      ) : error ? (
        <p className="text-red-400">❌ Error: {error}</p>
      ) : (
        <p>⏳ Logging in...</p>
      )}
    </main>
  );
}
