"use client";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !senha) {
      setMensagem("Preencha todos os campos!");
      return;
    }

    try {
      setCarregando(true);
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha }),
      });

      const data = await res.json();
      setMensagem(data.mensagem || (res.ok ? "Login ok!" : "Falha no login."));
    } catch (err) {
      setMensagem("Erro inesperado. Tente novamente.");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-2xl p-8 w-80">
        <h1 className="text-xl font-bold mb-4 text-center">Login</h1>

        <label className="block mb-2 text-sm">Email</label>
        <input
          type="email"
          className="w-full p-2 border rounded mb-4"
          value={email}
          onChange={(e) => setEmail(e.currentTarget.value)}
        />

        <label className="block mb-2 text-sm">Senha</label>
        <input
          type="password"
          className="w-full p-2 border rounded mb-4"
          value={senha}
          onChange={(e) => setSenha(e.currentTarget.value)}
        />

        <button
          type="submit"
          disabled={carregando}
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition disabled:opacity-60"
        >
          {carregando ? "Entrando..." : "Entrar"}
        </button>

        {mensagem && <p className="mt-4 text-center text-sm">{mensagem}</p>}
      </form>
    </div>
  );
}
