"use client";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !senha) {
      setMensagem("Preencha todos os campos!");
      return;
    }

    // Simulação de login
    if (email === "teste@teste.com" && senha === "123456") {
      setMensagem("✅ Login realizado com sucesso!");
    } else {
      setMensagem("❌ Usuário ou senha inválidos.");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-8 w-80"
      >
        <h1 className="text-xl font-bold mb-4 text-center">Login</h1>

        <label className="block mb-2 text-sm">Email</label>
        <input
          type="email"
          className="w-full p-2 border rounded mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label className="block mb-2 text-sm">Senha</label>
        <input
          type="password"
          className="w-full p-2 border rounded mb-4"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition"
        >
          Entrar
        </button>

        {mensagem && (
          <p className="mt-4 text-center text-sm">{mensagem}</p>
        )}
      </form>
    </div>
  );
}
