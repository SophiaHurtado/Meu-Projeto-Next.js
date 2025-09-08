"use client";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">
      <div className="bg-white rounded-2xl shadow-xl p-10 text-center w-96">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">
          👋 Bem-vindo ao Sistema
        </h1>
        <p className="mb-6 text-gray-600">
          Faça login ou cadastre-se para continuar.
        </p>

        <div className="flex flex-col gap-4">
          <Link
            href="/login"
            className="block bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600 transition"
          >
            🔑 Login
          </Link>

          <Link
            href="/register"
            className="block bg-green-500 text-white py-2 rounded-xl hover:bg-green-600 transition"
          >
            📝 Cadastro
          </Link>
        </div>
      </div>
    </div>
  );
}
